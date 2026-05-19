export const CRITERIA = ['urgency', 'deadline', 'docType', 'revisions'] as const;
export type Criterion = typeof CRITERIA[number];

export const PAIRWISE_MATRIX: number[][] = [
  [1,     3,   5,  7],
  [1/3,   1,   3,  5],
  [1/5, 1/3,   1,  3],
  [1/7, 1/5, 1/3,  1],
];

export const DOC_TYPE_WEIGHTS: Record<string, number> = {
  contract:   1.0,
  regulation: 0.9,
  report:     0.6,
  memo:       0.3,
};