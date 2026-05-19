import { useMemo } from 'react';
import { rankDocumentsByPriority } from '@/lib/ahp/ahp.engine';
import type { Document } from '@/types/document.types';

export function usePriorityScore(documents: Document[]) {
  const ranked = useMemo(
    () => rankDocumentsByPriority(documents),
    [documents]
  );

  return {
    rankedDocuments: ranked,
    topPriority: ranked[0] ?? null,
  };
}