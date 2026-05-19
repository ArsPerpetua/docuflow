import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Document } from '@/types/document.types';

const URGENCY_LABEL: Record<number, string> = { 1: 'Low', 2: 'Medium', 3: 'High' };

const URGENCY_STYLE: Record<number, { color: string; bg: string; border: string }> = {
  1: { color: 'var(--green)',  bg: 'var(--green-bg)',  border: '#9FE1CB' },
  2: { color: 'var(--amber)',  bg: 'var(--amber-bg)',  border: '#FAC775' },
  3: { color: 'var(--red)',    bg: 'var(--red-bg)',    border: '#F09595' },
};

const SCORE_COLOR = (score: number) =>
  score >= 70 ? 'var(--red)' : score >= 40 ? 'var(--amber)' : 'var(--green)';

const TYPE_LABEL: Record<string, string> = {
  contract: 'Contract', regulation: 'Regulation', report: 'Report', memo: 'Memo',
};

function getDaysLeft(deadline: string): number {
  const deadlineMs = new Date(deadline).getTime();
  const nowMs = new Date().getTime();
  return Math.ceil((deadlineMs - nowMs) / (1000 * 60 * 60 * 24));
}

interface Props {
  document: Document;
}

export default function DocumentCard({ document: doc }: Props) {
  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging,
  } = useSortable({ id: doc.id });

  const daysLeft  = getDaysLeft(doc.deadline);
  const urgStyle  = URGENCY_STYLE[doc.urgencyLevel];

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      role="article"
      aria-label={`${doc.title}, ${doc.status}`}
      tabIndex={0}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
        background: 'var(--bg-white)',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-md)',
        padding: '14px',
        marginBottom: '8px',
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        boxShadow: isDragging ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transition: 'box-shadow 0.15s, opacity 0.15s',
      }}
    >
      {/* Title */}
      <p style={{
        fontSize: '13px',
        fontWeight: 500,
        lineHeight: 1.5,
        color: 'var(--text-primary)',
        marginBottom: '10px',
      }}>
        {doc.title}
      </p>

      {/* Badges */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 500,
          padding: '2px 8px',
          borderRadius: '4px',
          background: 'var(--bg-surface)',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-light)',
        }}>
          {TYPE_LABEL[doc.type] ?? doc.type}
        </span>

        <span style={{
          fontSize: '11px',
          fontWeight: 500,
          padding: '2px 8px',
          borderRadius: '4px',
          background: urgStyle.bg,
          color: urgStyle.color,
          border: `1px solid ${urgStyle.border}`,
        }}>
          {URGENCY_LABEL[doc.urgencyLevel]}
        </span>
      </div>

      {/* Deadline */}
      <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
        {daysLeft > 0
          ? `Deadline: ${daysLeft} hari lagi`
          : <span style={{ color: 'var(--red)', fontWeight: 500 }}>Overdue</span>
        }
      </p>

      {/* Priority score */}
      {doc.priorityScore !== undefined && (
        <div style={{
          marginTop: '10px',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            Priority score
          </span>
          <span style={{
            fontSize: '14px',
            fontWeight: 600,
            color: SCORE_COLOR(doc.priorityScore),
            letterSpacing: '-0.3px',
          }}>
            {doc.priorityScore}
          </span>
        </div>
      )}
    </div>
  );
}