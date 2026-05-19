import { useCallback, useEffect, useMemo, useState } from 'react';
import type { DragEndEvent } from '@dnd-kit/core';
import { useUpdateDocumentStatus } from './useDocuments';
import type { Document, DocumentStatus } from '@/types/document.types';

export const KANBAN_COLUMNS: { id: DocumentStatus; label: string }[] = [
  { id: 'draft', label: 'Draft' },
  { id: 'review', label: 'Review' },
  { id: 'revised', label: 'Revised' },
  { id: 'approved', label: 'Approved' },
];

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export function useKanban(initialDocuments: Document[]) {
  const [statusOverrides, setStatusOverrides] = useState<Record<string, DocumentStatus>>({});
  const [toast, setToast] = useState<ToastState>(null);
  const { mutate: updateStatus, isPending } = useUpdateDocumentStatus();

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const documents = useMemo(
    () =>
      initialDocuments.map((doc) => ({
        ...doc,
        status: statusOverrides[doc.id] ?? doc.status,
      })),
    [initialDocuments, statusOverrides]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) return;

      const docId = String(active.id);
      const newStatus = String(over.id) as DocumentStatus;
      const currentDoc = documents.find((d) => d.id === docId);

      if (!currentDoc || currentDoc.status === newStatus) return;

      const previousStatus = currentDoc.status;

      setStatusOverrides((prev) => ({
        ...prev,
        [docId]: newStatus,
      }));

      updateStatus(
        { id: docId, status: newStatus },
        {
          onSuccess: () => {
            setToast({
              type: 'success',
              message: `Status "${currentDoc.title}" berhasil diubah ke ${newStatus}.`,
            });
          },
          onError: () => {
            setStatusOverrides((prev) => ({
              ...prev,
              [docId]: previousStatus,
            }));
            setToast({
              type: 'error',
              message: `Gagal menyimpan perubahan "${currentDoc.title}".`,
            });
          },
        }
      );
    },
    [documents, updateStatus]
  );

  const getColumnDocuments = useCallback(
    (status: DocumentStatus) => documents.filter((d) => d.status === status),
    [documents]
  );

  return { documents, handleDragEnd, getColumnDocuments, toast, isSaving: isPending };
}