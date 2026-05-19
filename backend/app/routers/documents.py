from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Document, AuditLog
from ..schemas import DocumentOut, DocumentStatusUpdate

router = APIRouter(prefix="/api/documents", tags=["documents"])

@router.get("/", response_model=List[DocumentOut])
def get_documents(db: Session = Depends(get_db)):
    return db.query(Document).all()

@router.get("/{document_id}", response_model=DocumentOut)
def get_document(document_id: str, db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Dokumen tidak ditemukan")
    return doc

@router.patch("/{document_id}", response_model=DocumentOut)
def update_document_status(
    document_id: str,
    body: DocumentStatusUpdate,
    db: Session = Depends(get_db),
):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Dokumen tidak ditemukan")

    # Catat perubahan ke audit log
    log = AuditLog(
        document_id=document_id,
        changed_by=doc.created_by,
        old_status=doc.status,
        new_status=body.status,
    )
    db.add(log)

    doc.status = body.status
    db.commit()
    db.refresh(doc)
    return doc