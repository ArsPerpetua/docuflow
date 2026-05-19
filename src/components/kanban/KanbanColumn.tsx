import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import DocumentCard from './DocumentCard';
import type { Document, DocumentStatus } from '@/types/document.types';

const COLUMN_ACCENT: Record<DocumentStatus, string> = {
  draft:    '#A8A69F',
  review:   '#BA7517',
  revised:  '#185FA5',
  approved: '#0F6E56',
};

interface Props {
  columnId: DocumentStatus;
  label: string;
  documents: Document[];
}

export default function KanbanColumn({ columnId, label, documents }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });
  const accent = COLUMN_ACCENT[columnId];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: '260px', maxWidth: '320px' }}>

      {/* Column header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '12px',
        padding: '0 2px',
      }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: accent,
          flexShrink: 0,
        }} />
        <span style={{
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          color: 'var(--text-secondary)',
        }}>
          {label}
        </span>
        <span style={{
          marginLeft: 'auto',
          fontSize: '11px',
          fontWeight: 500,
          background: 'var(--bg-white)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
          borderRadius: '10px',
          padding: '1px 8px',
          minWidth: '24px',
          textAlign: 'center',
        }}>
          {documents.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        aria-label={`Kolom ${label}, ${documents.length} dokumen`}
        style={{
          flex: 1,
          background: isOver ? 'rgba(29,158,117,0.06)' : 'transparent',
          borderRadius: 'var(--radius-lg)',
          border: isOver ? '2px dashed #9FE1CB' : '2px dashed transparent',
          padding: '4px',
          minHeight: '480px',
          transition: 'all 0.15s',
        }}
      >
        <SortableContext
          items={documents.map((d) => d.id)}
          strategy={verticalListSortingStrategy}
        >
          {documents.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </SortableContext>

        {documents.length === 0 && (
          <div style={{
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            fontSize: '12px',
          }}>
            Drop di sini
          </div>
        )}
      </div>
    </div>
  );
}