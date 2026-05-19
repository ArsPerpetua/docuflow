import { useTranslation } from 'react-i18next';
import type { Document } from '@/types/document.types';

const STATUS_COLOR: Record<string, string> = {
  draft:    '#888780',
  review:   '#BA7517',
  revised:  '#185FA5',
  approved: '#1D9E75',
};

interface Props {
  documents: Document[];
  userId: string;
}

function getDaysLeft(deadline: string): number {
  const deadlineMs = new Date(deadline).getTime();
  const nowMs = new Date().getTime();
  return Math.ceil((deadlineMs - nowMs) / (1000 * 60 * 60 * 24));
}

export default function CreatorDashboard({ documents, userId }: Props) {
  const { t } = useTranslation();
  const myDocs = documents.filter((d) => d.createdBy === userId);

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <p style={{ fontSize: '18px', fontWeight: 500, marginBottom: '20px' }}>
        {t('dashboard.myDocuments')}
      </p>

      <div style={{
        background: 'white',
        border: '0.5px solid #D3D1C7',
        borderRadius: '12px',
        overflow: 'hidden',
      }}>
        {myDocs.map((doc, index) => {
          const daysLeft = getDaysLeft(doc.deadline);

          return (
            <div
              key={doc.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 20px',
                borderBottom: index < myDocs.length - 1 ? '0.5px solid #D3D1C7' : 'none',
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', fontWeight: 500, margin: '0 0 2px' }}>
                  {doc.title}
                </p>
                <p style={{ fontSize: '11px', color: '#888780', margin: 0 }}>
                  {t('document.deadline')}: {daysLeft > 0
                    ? t('document.daysLeft', { count: daysLeft })
                    : t('document.overdue')}
                </p>
              </div>
              <span style={{
                fontSize: '11px',
                padding: '3px 10px',
                borderRadius: '10px',
                background: STATUS_COLOR[doc.status] + '20',
                color: STATUS_COLOR[doc.status],
                fontWeight: 500,
                textTransform: 'capitalize',
              }}>
                {t(`kanban.columns.${doc.status}`)}
              </span>
            </div>
          );
        })}

        {myDocs.length === 0 && (
          <p style={{ padding: '24px', color: '#888780', fontSize: '13px', textAlign: 'center' }}>
            {t('kanban.empty')}
          </p>
        )}
      </div>
    </div>
  );
}