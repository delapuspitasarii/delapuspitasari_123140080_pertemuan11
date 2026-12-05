# Tugas Pertemuan 11 - Kerangka Kerja FastAPI
- **Nama:** Dela Puspita Sari
- **NIM:** 123140080
- **Kelas:** PAW (RB)

---

## Tugas Mandiri Bagian 1 — Mengenal FastAPI dan Server Pertama

### 1. Pengujian Endpoint `/` dan `/docs` (Swagger UI)
Server FastAPI berhasil dijalankan pada `http://localhost:8000` dan diuji melalui halaman `/docs` menggunakan tombol **Execute** dengan respons status `200 OK` (`{"pesan": "API KRS berjalan"}`).

![Pengujian Swagger UI](bagian-1/bukti/1-swagger-docs.png)

---

### 2. Pengamatan Console Browser Sebelum dan Sesudah CORS Dipasang

#### A. Sebelum CORS Dipasang
* **Tampilan Layar:** Muncul pesan error gagal mengambil data dari server.
* **Pesan Console:** Muncul error merah `Access to fetch at 'http://localhost:8000/' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource` beserta `Failed to load resource: net::ERR_FAILED`.

![Sebelum CORS Dipasang](bagian-1/bukti/2-sebelum-cors.png)

#### B. Sesudah CORS Dipasang
* **Tampilan Layar:** Muncul tulisan hijau `Berhasil terhubung: API KRS berjalan`.
* **Pesan Console:** Seluruh pesan error merah pada tab Console hilang dan hanya menampilkan log normal `[HMR] connected`.

![Sesudah CORS Dipasang](bagian-1/bukti/3-sesudah-cors.png)

---

## Tugas Mandiri Bagian 2 — Routing: Path dan Query Parameter

**Identitas & Perhitungan Parameter:**
- **NIM:** `123140080` (Digit terakhir $A = 0 \rightarrow 5$)
- **Nilai bawaan `batas` pada `GET /matkul`:** $5 + A = 5 + 5 = 10$

### 1. Pengujian `GET /matkul` (Query Parameter `sks` & `batas`)
Endpoint `GET /matkul` berhasil diuji dengan parameter query `sks=3` dan nilai bawaan `batas=10`, mengembalikan daftar mata kuliah yang sesuai dengan status `200 OK`.

![Pengujian GET /matkul](bagian-2/bukti/1-get-matkul.png)

### 2. Pengujian Validasi Tipe Data `/matkul?sks=tiga` (Respons 422)
Saat parameter `sks` diisi dengan string `"tiga"`, FastAPI menolak request sebelum fungsi dijalankan dan mengembalikan status **422 Unprocessable Entity** dengan detail respons berikut:
```json
{
  "detail": [
    {
      "type": "int_parsing",
      "loc": [
        "query",
        "sks"
      ],
      "msg": "Input should be a valid integer, unable to parse string as an integer",
      "input": "tiga"
    }
  ]
}
```

![Respons 422 sks=tiga](bagian-2/bukti/2-error-422-sks.png)

### 3. Pengujian `GET /matkul/{kode}` (Path Parameter & Error 404)
Pengujian path parameter `kode` dengan kode mata kuliah yang tidak terdaftar (misalnya `IF25-99999`) berhasil memicu `HTTPException` dengan status **404 Not Found** (`{"detail": "Mata kuliah tidak ditemukan"}`).

![Pengujian GET /matkul/{kode} 404](bagian-2/bukti/3-get-matkul-404.png)

### 4. Pengujian `GET /halo/{nama}` (Endpoint Sapaan)
Endpoint baru `GET /halo/{nama}` berhasil mengembalikan pesan sapaan dinamis sesuai path parameter `nama` yang dimasukkan dengan status `200 OK`.

![Pengujian GET /halo/{nama}](bagian-2/bukti/4-get-halo.png)