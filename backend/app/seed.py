from datetime import datetime, timezone

from .database import Base, SessionLocal, engine
from .models import Document, DocumentStatus, DocumentType, User, UserRole


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Kalau user sudah ada, anggap seed pernah jalan
        if db.query(User).first():
            print("Data sudah ada, skip seeding.")
            return

        users = [
            User(
                id="user-01",
                name="Dicksa Ananda",
                email="dicksa@docuflow.id",
                role=UserRole.document_creator,
                department="IT",
            ),
            User(
                id="user-02",
                name="Budi Santoso",
                email="budi@docuflow.id",
                role=UserRole.document_creator,
                department="Hukum",
            ),
            User(
                id="user-03",
                name="Siti Rahayu",
                email="siti@docuflow.id",
                role=UserRole.document_creator,
                department="HR",
            ),
            User(
                id="supervisor-01",
                name="Johan Iswara",
                email="johan@docuflow.id",
                role=UserRole.supervisor,
                department="IT",
            ),
        ]

        db.add_all(users)
        db.commit()

        documents = [
            Document(
                id="doc-001",
                title="Perjanjian Kerjasama Vendor IT 2025",
                type=DocumentType.contract,
                status=DocumentStatus.review,
                created_by="user-01",
                assigned_to="supervisor-01",
                deadline=datetime(2026, 5, 25, 17, 0, tzinfo=timezone.utc),
                urgency_level=3,
                revision_count=2,
                tags=["vendor", "IT", "urgent"],
            ),
            Document(
                id="doc-002",
                title="Laporan Kinerja Q1 Divisi Hukum",
                type=DocumentType.report,
                status=DocumentStatus.draft,
                created_by="user-02",
                assigned_to=None,
                deadline=datetime(2026, 6, 15, 17, 0, tzinfo=timezone.utc),
                urgency_level=1,
                revision_count=0,
                tags=["quarterly", "hukum"],
            ),
            Document(
                id="doc-003",
                title="Regulasi Pengadaan Barang 2025",
                type=DocumentType.regulation,
                status=DocumentStatus.revised,
                created_by="user-01",
                assigned_to="supervisor-01",
                deadline=datetime(2026, 5, 20, 17, 0, tzinfo=timezone.utc),
                urgency_level=2,
                revision_count=3,
                tags=["pengadaan", "regulasi"],
            ),
            Document(
                id="doc-004",
                title="Memo Internal Kebijakan WFH",
                type=DocumentType.memo,
                status=DocumentStatus.approved,
                created_by="user-03",
                assigned_to="supervisor-01",
                deadline=datetime(2026, 5, 30, 17, 0, tzinfo=timezone.utc),
                urgency_level=1,
                revision_count=1,
                tags=["HR", "kebijakan"],
            ),
            Document(
                id="doc-005",
                title="Kontrak Sewa Gedung Kantor Baru",
                type=DocumentType.contract,
                status=DocumentStatus.draft,
                created_by="user-02",
                assigned_to=None,
                deadline=datetime(2026, 5, 22, 17, 0, tzinfo=timezone.utc),
                urgency_level=3,
                revision_count=0,
                tags=["properti", "urgent"],
            ),
        ]

        db.add_all(documents)
        db.commit()
        print("Seeding selesai.")

    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()