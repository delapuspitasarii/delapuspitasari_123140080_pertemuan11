from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="API KRS - Bagian 2")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pemrograman Berorientasi Objek", "sks": 3},
    {"kode": "IF25-22021", "nama": "Basis Data", "sks": 4},
    {"kode": "IF25-22025", "nama": "Jaringan Komputer", "sks": 3},
    {"kode": "IF25-22030", "nama": "Kecerdasan Buatan", "sks": 3},
    {"kode": "IF25-22035", "nama": "Sistem Operasi", "sks": 3},
]

@app.get("/")
def beranda():
    return {"pesan": "API KRS Bagian 2 berjalan"}

@app.get("/matkul")
def daftar(sks: int | None = None, batas: int = 10):
    hasil = [m for m in DATA if sks is None or m["sks"] == sks]
    return hasil[:batas]

@app.get("/matkul/{kode}")
def detail(kode: str):
    for m in DATA:
        if m["kode"] == kode:
            return m
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.get("/halo/{nama}")
def sapa(nama: str):
    return {"pesan": f"Halo, {nama}! Selamat datang di API KRS."}