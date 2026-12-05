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
