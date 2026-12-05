from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="API KRS - Praktikum P11 (Full CRUD)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA = [
    {"id": 1, "kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"id": 2, "kode": "IF25-22017", "nama": "Pemrograman Berorientasi Objek", "sks": 3},
    {"id": 3, "kode": "IF25-22021", "nama": "Basis Data", "sks": 4},
]

class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)

class MatkulOut(MatkulIn):
    id: int

@app.get("/")
def beranda():
    return {"pesan": "API KRS Praktikum P11 berjalan"}

@app.get("/matkul", response_model=list[MatkulOut])
def daftar(sks: int | None = None, batas: int = 10):
    hasil = [m for m in DATA if sks is None or m["sks"] == sks]
    return hasil[:batas]

@app.get("/matkul/{kode}", response_model=MatkulOut)
def detail(kode: str):
    for m in DATA:
        if m["kode"] == kode:
            return m
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn):
    for item in DATA:
        if item["kode"] == m.kode:
            raise HTTPException(status_code=409, detail="Kode mata kuliah sudah terdaftar")
    baru = {"id": len(DATA) + 1, **m.model_dump()}
    DATA.append(baru)
    return baru

@app.put("/matkul/{kode}", response_model=MatkulOut)
def ubah(kode: str, m: MatkulIn):
    for i, item in enumerate(DATA):
        if item["kode"] == kode:
            terbaru = {"id": item["id"], **m.model_dump()}
            DATA[i] = terbaru
            return terbaru
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.delete("/matkul/{kode}", status_code=204)
def hapus(kode: str):
    for i, item in enumerate(DATA):
        if item["kode"] == kode:
            DATA.pop(i)
            return Response(status_code=204)
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")