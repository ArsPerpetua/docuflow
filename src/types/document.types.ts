export type DocumentStatus = 'draft' | 'review' | 'revised' | 'approved';
export type DocumentType = 'contract' | 'regulation' | 'report' | 'memo';
export type UserRole = 'document_creator' | 'supervisor' | 'admin';

export interface Document {
  id: string;
  title: string;
  type: DocumentType;
  status: DocumentStatus;
  createdBy: string;
  assignedTo: string | null;
  createdAt: string;
  deadline: string;
  urgencyLevel: 1 | 2 | 3;
  revisionCount: number;
  priorityScore?: number;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}