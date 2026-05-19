from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from .models import DocumentStatus, DocumentType, UserRole


class UserOut(BaseModel):
    id: str
    name: str
    email: str
    role: UserRole
    department: str

    class Config:
        from_attributes = True


class DocumentOut(BaseModel):
    id: str
    title: str
    type: DocumentType
    status: DocumentStatus
    created_by: str
    assigned_to: Optional[str]
    created_at: datetime
    deadline: datetime
    urgency_level: int
    revision_count: int
    tags: list[str]

    class Config:
        from_attributes = True


class DocumentCreate(BaseModel):
    title: str
    type: DocumentType
    deadline: datetime
    urgency_level: int = 1
    assigned_to: Optional[str] = None
    tags: list[str] = Field(default_factory=list)


class DocumentStatusUpdate(BaseModel):
    status: DocumentStatus