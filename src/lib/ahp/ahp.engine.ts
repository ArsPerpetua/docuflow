import { PAIRWISE_MATRIX, DOC_TYPE_WEIGHTS } from './ahp.constants';
import type { Document } from '@/types/document.types';

function computeCriteriaWeights(): number[] {
  const n = PAIRWISE_MATRIX.length;
  const colSums = Array(n).fill(0);

  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      colSums[j] += PAIRWISE_MATRIX[i][j];

  return PAIRWISE_MATRIX.map((row) => {
    const normalized = row.map((val, j) => val / colSums[j]);
    return normalized.reduce((a, b) => a + b, 0) / n;
  });
}

function scoreDocument(doc: Document, weights: number[]): number {
  const now = Date.now();
  const daysLeft = Math.max(
    0,
    (new Date(doc.deadline).getTime() - now) / (1000 * 60 * 60 * 24)
  );

  const urgencyScore  = doc.urgencyLevel / 3;
  const deadlineScore = Math.max(0, 1 - daysLeft / 30);
  const docTypeScore  = DOC_TYPE_WEIGHTS[doc.type] ?? 0.5;
  const revisionScore = Math.min(doc.revisionCount / 5, 1);

  return [urgencyScore, deadlineScore, docTypeScore, revisionScore]
    .reduce((total, score, i) => total + score * weights[i], 0);
}

export function rankDocumentsByPriority(documents: Document[]): Document[] {
  const weights = computeCriteriaWeights();

  return documents
    .map((doc) => ({
      ...doc,
      priorityScore: Math.round(scoreDocument(doc, weights) * 100),
    }))
    .sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));
}