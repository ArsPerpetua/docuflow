import { useTranslation } from 'react-i18next';
import type { Document } from '@/types/document.types';

const SCORE_COLOR = (score: number) => {
  if (score >= 70) return '#A32D2D';
  if (score >= 40) return '#BA7517';
  return '#1D9E75';
};

interface Props {
  documents: Document[];
}

function getDaysLeft(deadline: string): number {
  const deadlineMs = new Date(deadline).getTime();
  const nowMs = new Date().getTime();
  return Math.ceil((deadlineMs - nowMs) / (1000 * 60 * 60 * 24));
}

export default function PriorityQueue({ documents }: Props) {
  const { t } = useTranslation();

  return (
    <div style={{
      background: 'white',
      border: '0.5px solid #D3D1C7',
      borderRadius: '12px',
      padding: '20px',
    }}>
      <p style={{ fontSize: '13px', fontWeight: 500, margin: '0 0 16px' }}>
        {t('dashboard.priorityQueue')}
      </p>

      {documents.length === 0 && (
        <p style={{ fontSize: '13px', color: '#888780' }}>{t('dashboard.noPriority')}</p>
      )}

      {documents.map((doc, index) => {
        const score = doc.priorityScore ?? 0;
        const daysLeft = getDaysLeft(doc.deadline);

        return (
          <div
            key={doc.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 0',
              borderBottom: index < documents.length - 1 ? '0.5px solid #D3D1C7' : 'none',
            }}
          >
            <span style={{
              fontSize: '11px',
              fontWeight: 500,
              color: '#888780',
              minWidth: '20px',
            }}>
              #{index + 1}
            </span>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontSize: '13px',
                fontWeight: 500,
                margin: '0 0 2px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {doc.title}
              </p>
              <p style={{ fontSize: '11px', color: '#888780', margin: 0 }}>
                {daysLeft > 0
                  ? t('document.daysLeft', { count: daysLeft })
                  : t('document.overdue')}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <p style={{
                fontSize: '18px',
                fontWeight: 500,
                color: SCORE_COLOR(score),
                margin: 0,
              }}>
                {score}
              </p>
              <p style={{ fontSize: '10px', color: '#888780', margin: 0 }}>
                {t('document.score')}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}