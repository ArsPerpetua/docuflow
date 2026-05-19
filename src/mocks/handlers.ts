import { http, HttpResponse } from 'msw';
import { mockDocuments } from './data/documents.mock';
import type { Document } from '@/types/document.types';

export const handlers = [
  http.get('/api/documents', () => {
    return HttpResponse.json(mockDocuments);
  }),

  http.patch('/api/documents/:id', async ({ params, request }) => {
    const body = (await request.json()) as { status: string };
    const index = mockDocuments.findIndex((d) => d.id === params.id);

    if (index === -1) {
      return new HttpResponse(null, { status: 404 });
    }

    mockDocuments[index].status = body.status as Document['status'];
    return HttpResponse.json(mockDocuments[index]);
  }),
];