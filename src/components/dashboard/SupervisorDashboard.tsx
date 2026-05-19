import { useTranslation } from 'react-i18next';
import { usePriorityScore } from '@/hooks/usePriorityScore';
import StatCard from './StatCard';
import PriorityQueue from './PriorityQueue';
import type { Document } from '@/types/document.types';

interface Props {
  documents: Document[];
}

export default function SupervisorDashboard({ documents }: Props) {
  const { t } = useTranslation();
  const { rankedDocuments, topPriority } = usePriorityScore(
    documents.filter((d) => d.status === 'review')
  );

  const totalDocs   = documents.length;
  const needsReview = documents.filter((d) => d.status === 'review').length;
  const approved    = documents.filter((d) => d.status === 'approved').length;

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <p style={{ fontSize: '18px', fontWeight: 500, marginBottom: '20px' }}>
        {t('dashboard.title')}
      </p>

      {/* Stat cards */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <StatCard label={t('dashboard.totalDocs')}   value={totalDocs} />
        <StatCard label={t('dashboard.needsReview')} value={needsReview} accent="#BA7517" />
        <StatCard label={t('dashboard.approved')}    value={approved}    accent="#1D9E75" />
      </div>

      {/* Top priority banner */}
      {topPriority && (
        <div style={{
          background: '#FCEBEB',
          border: '1px solid #F09595',
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <p style={{ fontSize: '11px', color: '#A32D2D', margin: '0 0 4px', fontWeight: 500 }}>
              {t('dashboard.topPriority')}
            </p>
            <p style={{ fontSize: '14px', fontWeight: 500, margin: 0, color: '#2C2C2A' }}>
              {topPriority.title}
            </p>
          </div>
          <div style={{
            fontSize: '28px',
            fontWeight: 500,
            color: '#A32D2D',
          }}>
            {topPriority.priorityScore}
          </div>
        </div>
      )}

      {/* Priority queue */}
      <PriorityQueue documents={rankedDocuments} />
    </div>
  );
}