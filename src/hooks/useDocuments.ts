import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Document, DocumentStatus, DocumentType, User } from '@/types/document.types';

type DocumentApi = {
  id: string;
  title: string;
  type: DocumentType;
  status: DocumentStatus;
  created_by: string;
  assigned_to: string | null;
  created_at: string;
  deadline: string;
  urgency_level: number;
  revision_count: number;
  tags: string[];
};

type UserApi = User;

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000').replace(/\/+$/, '');

function mapDocument(doc: DocumentApi): Document {
  return {
    id: doc.id,
    title: doc.title,
    type: doc.type,
    status: doc.status,
    createdBy: doc.created_by,
    assignedTo: doc.assigned_to,
    createdAt: doc.created_at,
    deadline: doc.deadline,
    urgencyLevel: doc.urgency_level as 1 | 2 | 3,
    revisionCount: doc.revision_count,
    tags: doc.tags,
  };
}

async function fetchDocuments(): Promise<Document[]> {
  const res = await fetch(`${API_BASE_URL}/api/documents/`);
  if (!res.ok) throw new Error('Gagal mengambil data dokumen');
  const data: DocumentApi[] = await res.json();
  return data.map(mapDocument);
}

async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE_URL}/api/users`);
  if (!res.ok) throw new Error('Gagal mengambil data user');
  const data: UserApi[] = await res.json();
  return data;
}

async function updateDocumentStatus(id: string, status: DocumentStatus): Promise<Document> {
  const res = await fetch(`${API_BASE_URL}/api/documents/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) throw new Error('Gagal mengupdate status');

  const data: DocumentApi = await res.json();
  return mapDocument(data);
}

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: fetchDocuments,
    staleTime: 10_000,
  });
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 60_000,
  });
}

export function useUpdateDocumentStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DocumentStatus }) =>
      updateDocumentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
}