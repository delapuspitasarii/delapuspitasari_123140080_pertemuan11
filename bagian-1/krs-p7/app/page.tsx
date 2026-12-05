"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<{ pesan: string } | null>(null);
  const [galat, setGalat] = useState<Error | null>(null);

  useEffect(() => {
    fetch("http://localhost:8000/")
      .then((r) => r.json())
      .then(setData)
      .catch(setGalat);
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Halaman KRS (Pertemuan 7)</h1>
      {galat && (
        <p style={{ color: "red" }}>
          Error: Gagal mengambil data dari server (Cek Console)
        </p>
      )}
      {data && (
        <p style={{ color: "green" }}>
          Berhasil terhubung: {data.pesan}
        </p>
      )}
    </main>
  );
}