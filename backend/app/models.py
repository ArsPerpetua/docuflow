from sqlalchemy import Column, String, Integer, DateTime, Enum, ForeignKey, ARRAY
from sqlalchemy.sql import func
from .database import Base
import enum


class DocumentStatus(str, enum.Enum):
    draft = "draft"
    review = "review"
    revised = "revised"
    approved = "approved"


class DocumentType(str, enum.Enum):
    contract = "contract"
    regulation = "regulation"
    report = "report"
    memo = "memo"


class UserRole(str, enum.Enum):
    document_creator = "document_creator"
    supervisor = "supervisor"
    admin = "admin"


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    role = Column(Enum(UserRole), nullable=False)
    department = Column(String, nullable=False)


class Document(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True)
    title = Column(String, nullable=False)
    type = Column(Enum(DocumentType), nullable=False)
    status = Column(Enum(DocumentStatus), nullable=False, default=DocumentStatus.draft)
    created_by = Column(String, ForeignKey("users.id"), nullable=False)
    assigned_to = Column(String, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    deadline = Column(DateTime(timezone=True), nullable=False)
    urgency_level = Column(Integer, nullable=False, default=1)
    revision_count = Column(Integer, nullable=False, default=0)
    tags = Column(ARRAY(String), nullable=False, default=list)


class AuditLog(Base):
    __tablename__ = "audit_log"

    id = Column(Integer, primary_key=True, autoincrement=True)
    document_id = Column(String, ForeignKey("documents.id"), nullable=False)
    changed_by = Column(String, ForeignKey("users.id"), nullable=False)
    old_status = Column(Enum(DocumentStatus), nullable=True)
    new_status = Column(Enum(DocumentStatus), nullable=False)
    changed_at = Column(DateTime(timezone=True), server_default=func.now())