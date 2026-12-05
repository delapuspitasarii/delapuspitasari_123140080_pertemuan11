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


---

## Tugas Mandiri Bagian 3 — Request dan Response Model

### 1. Pengujian `POST /matkul` (`201 Created` dan `409 Conflict`)
* Mengirim data mata kuliah baru dengan format valid berhasil disimpan dan mengembalikan status **201 Created**.
* Mengirim ulang data dengan `kode` yang sudah ada ditolak oleh server dengan status **409 Conflict** (`"Kode mata kuliah sudah terdaftar"`).

![POST /matkul 201 Created](bagian-3/bukti/1-post-201.png)
![POST /matkul 409 Conflict](bagian-3/bukti/2-post-409.png)

---

### 2. Pengujian Empat Body Salah pada `POST /matkul` (Respons `422`)

| No | Body JSON yang Dikirim | `loc` (Lokasi Error) | `msg` (Pesan Validasi) |
| :-: | :--- | :--- | :--- |
| 1 | `{"kode": "IF25-22014", "sks": 3}` | `["body", "nama"]` | `Field required` |
| 2 | `{"kode": "22014", "nama": "Web", "sks": 3}` | `["body", "kode"]` | `String should match pattern '^IF\d{2}-\d{5}$'` |
| 3 | `{"kode": "IF25-22014", "nama": "Web", "sks": "tiga"}` | `["body", "sks"]` | `Input should be a valid integer, unable to parse string as an integer` |
| 4 | `{"kode": "IF25-22014", "nama": "Web", "sks": 9}` | `["body", "sks"]` | `Input should be less than or equal to 6` |

![422 Nama Tidak Ada](bagian-3/bukti/3-422-nama-kosong.png)
![422 Kode Tidak Berpola](bagian-3/bukti/4-422-kode-pola.png)
![422 SKS Bukan Angka](bagian-3/bukti/5-422-sks-string.png)
![422 SKS di Luar 1-6](bagian-3/bukti/6-422-sks-range.png)

---

### 3. Pengujian `PUT /matkul/{kode}` (`404 Not Found` dan `200 OK`)
* Pemanggilan `PUT /matkul/IF25-99999` (kode tidak terdaftar) mengembalikan status **404 Not Found** (`"Mata kuliah tidak ditemukan"`).
* Pemanggilan `PUT /matkul/IF25-22014` berhasil memperbarui data mata kuliah dan mengembalikan status **200 OK**.

![PUT /matkul 404](bagian-3/bukti/7-put-404.png)
![PUT /matkul 200](bagian-3/bukti/8-put-200.png)


---

## Tugas Mandiri Bagian 4 — Tugas Praktikum Pertemuan 11 (Full CRUD & Next.js)

Pada bagian terakhir pertemuan ini, saya melengkapi API manajemen mata kuliah (`/matkul`) agar memenuhi kaidah REST secara utuh menggunakan list Python di memori, memasang pengaturan CORS, serta menghubungkannya dengan halaman KRS berbasis Next.js.

### 1. Kelengkapan Lima Endpoint REST CRUD (`/matkul`)
Saya telah melengkapi kelima endpoint utama pada sumber daya `/matkul` dengan penamaan URL menggunakan kata benda jamak serta kode status HTTP yang sesuai dengan kontrak API:

| Metode & Path | Fungsi / Tindakan | Kode Status |
| :--- | :--- | :--- |
| `GET /matkul` | Menampilkan daftar mata kuliah (mendukung filter `sks` & `batas`) | `200 OK` |
| `GET /matkul/{kode}` | Mengambil detail satu mata kuliah berdasarkan kode | `200 OK` / `404 Not Found` |
| `POST /matkul` | Menambahkan data mata kuliah baru melalui request body | `201 Created` / `409 Conflict` / `422` |
| `PUT /matkul/{kode}` | Memperbarui seluruh data mata kuliah yang sudah terdaftar | `200 OK` / `404 Not Found` |
| `DELETE /matkul/{kode}` | Menghapus mata kuliah berdasarkan kode | `204 No Content` / `404 Not Found` |

Pengujian seluruh endpoint dilakukan melalui Swagger UI (`/docs`), termasuk memastikan penghapusan data yang valid mengembalikan status `204 No Content` tanpa body respons, sedangkan kode yang tidak terdaftar mengembalikan `404 Not Found`:

![DELETE 204 No Content](bagian-4/bukti/1-delete-204.png)
![DELETE 404 Not Found](bagian-4/bukti/2-delete-404.png)

---

### 2. Integrasi Next.js (`http://localhost:3000`) & Pesan Validasi `422` per Kolom
Agar frontend Next.js dapat berkomunikasi dengan backend FastAPI tanpa diblokir oleh kebijakan keamanan browser (*Same-Origin Policy*), saya menambahkan `CORSMiddleware` pada `main.py` dengan konfigurasi `allow_origins=["http://localhost:3000"]`.

Pada sisi antarmuka (`bagian-4/frontend/app/page.tsx`), formulir **Tambah Mata Kuliah** menangani respons dari API dengan alur berikut:
- Ketika pengguna mengirimkan input yang tidak sesuai aturan validasi Pydantic, backend mengembalikan status **`422 Unprocessable Content`** beserta array `detail`. Frontend kemudian memetakan setiap elemen `detail` berdasarkan nama field pada `loc` dan menampilkan pesan error-nya tepat di bawah kolom yang bermasalah (`kode`, `nama`, dan `sks`).
- Ketika input valid, data berhasil disimpan dengan status **`201 Created`** dan daftar mata kuliah pada tabel langsung diperbarui secara otomatis.

![Validasi 422 di Dekat Kolom Next.js](bagian-4/bukti/3-nextjs-validasi-422.png)
![CRUD KRS Berhasil di Next.js](bagian-4/bukti/4-nextjs-crud-sukses.png)

---

## Cara Menjalankan Proyek (Bagian 4)

1. **Menjalankan Backend FastAPI (`http://localhost:8000`):**
   ```powershell
   cd bagian-4\backend
   ..\..\bagian-1\starter\.venv\Scripts\python.exe -m uvicorn main:app --reload
   ```

2. **Menjalankan Frontend Next.js (`http://localhost:3000`):**
   ```powershell
   cd bagian-4\frontend
   npm run dev
   ```