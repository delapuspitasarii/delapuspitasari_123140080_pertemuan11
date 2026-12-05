"use client";

import { useEffect, useState, FormEvent } from "react";

const API_URL = "http://localhost:8000";

interface Matkul {
  id: number;
  kode: string;
  nama: string;
  sks: number;
}

interface GalatKolom {
  kode?: string;
  nama?: string;
  sks?: string;
}

export default function HalamanKRS() {
  const [daftarMatkul, setDaftarMatkul] = useState<Matkul[]>([]);
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [galatKolom, setGalatKolom] = useState<GalatKolom>({});
  const [galatUmum, setGalatUmum] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  async function muatMatkul() {
    try {
      const res = await fetch(`${API_URL}/matkul`);
      if (res.ok) {
        const data: Matkul[] = await res.json();
        setDaftarMatkul(data);
      }
    } catch {
      setGalatUmum("Tidak dapat terhubung ke server FastAPI.");
    }
  }

  useEffect(() => {
    muatMatkul();
  }, []);

  async function handleTambah(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalatKolom({});
    setGalatUmum("");
    setPesanSukses("");

    const payload = {
      kode: kode,
      nama: nama,
      sks: sks === "" ? "" : Number.isNaN(Number(sks)) ? sks : Number(sks),
    };

    const res = await fetch(`${API_URL}/matkul`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // Tugas 4: Tampilkan pesan dari detail respons 422 di dekat kolomnya
    if (res.status === 422) {
      const { detail } = await res.json();
      const errorMap: GalatKolom = {};
      detail.forEach((err: { loc: (string | number)[]; msg: string }) => {
        const namaKolom = String(err.loc[err.loc.length - 1]) as keyof GalatKolom;
        errorMap[namaKolom] = err.msg;
      });
      setGalatKolom(errorMap);
      return;
    }

    if (res.status === 409) {
      const data = await res.json();
      setGalatKolom({ kode: data.detail });
      return;
    }

    if (!res.ok) {
      setGalatUmum("Gagal menyimpan mata kuliah. Coba lagi.");
      return;
    }

    setPesanSukses("Mata kuliah berhasil ditambahkan.");
    setKode("");
    setNama("");
    setSks("");
    muatMatkul();
  }

  async function handleHapus(kodeMatkul: string) {
    const res = await fetch(`${API_URL}/matkul/${kodeMatkul}`, {
      method: "DELETE",
    });
    if (res.status === 204) {
      setPesanSukses(`Mata kuliah ${kodeMatkul} dihapus.`);
      muatMatkul();
    }
  }

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h1>Sistem Informasi KRS (Next.js + FastAPI)</h1>

      <section style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8, marginBottom: 24 }}>
        <h2>Tambah Mata Kuliah</h2>
        <form onSubmit={handleTambah} noValidate>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontWeight: "bold" }}>Kode Mata Kuliah</label>
            <input
              type="text"
              placeholder="Contoh: IF25-22099"
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4, border: "1px solid #ccc", borderRadius: 4 }}
            />
            {galatKolom.kode && (
              <p style={{ color: "#d93025", fontSize: 13, margin: "4px 0 0" }}>{galatKolom.kode}</p>
            )}
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontWeight: "bold" }}>Nama Mata Kuliah</label>
            <input
              type="text"
              placeholder="Contoh: Kecerdasan Buatan"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4, border: "1px solid #ccc", borderRadius: 4 }}
            />
            {galatKolom.nama && (
              <p style={{ color: "#d93025", fontSize: 13, margin: "4px 0 0" }}>{galatKolom.nama}</p>
            )}
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontWeight: "bold" }}>Jumlah SKS (1 - 6)</label>
            <input
              type="text"
              placeholder="Contoh: 3"
              value={sks}
              onChange={(e) => setSks(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4, border: "1px solid #ccc", borderRadius: 4 }}
            />
            {galatKolom.sks && (
              <p style={{ color: "#d93025", fontSize: 13, margin: "4px 0 0" }}>{galatKolom.sks}</p>
            )}
          </div>

          <button
            type="submit"
            style={{ padding: "10px 18px", background: "#0070f3", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}
          >
            Simpan Mata Kuliah
          </button>
        </form>

        {galatUmum && <p style={{ color: "#d93025", marginTop: 12 }}>{galatUmum}</p>}
        {pesanSukses && <p style={{ color: "#188038", marginTop: 12 }}>{pesanSukses}</p>}
      </section>

      <section>
        <h2>Daftar Mata Kuliah Tersedia</h2>
        <table border={1} cellPadding={10} style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th>Kode</th>
              <th>Nama Mata Kuliah</th>
              <th>SKS</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {daftarMatkul.map((mk) => (
              <tr key={mk.id}>
                <td>{mk.kode}</td>
                <td>{mk.nama}</td>
                <td style={{ textAlign: "center" }}>{mk.sks}</td>
                <td style={{ textAlign: "center" }}>
                  <button
                    onClick={() => handleHapus(mk.kode)}
                    style={{ background: "#d93025", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 4, cursor: "pointer" }}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}