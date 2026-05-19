from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import documents, users
from .seed import seed

# Buat tabel di database
Base.metadata.create_all(bind=engine)

# Jalankan seed data
seed()

app = FastAPI(title="DocuFlow API", version="1.0.0")

# CORS — izinkan React dev server mengakses API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router)
app.include_router(users.router)


@app.get("/")
def root():
    return {"message": "DocuFlow API is running"}
