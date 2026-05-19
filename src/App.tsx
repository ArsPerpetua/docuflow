import { useState } from 'react';
import { useDocuments } from '@/hooks/useDocuments';
import { usePriorityScore } from '@/hooks/usePriorityScore';
import { useAuthStore } from '@/store/authStore';
import KanbanBoard from '@/components/kanban/KanbanBoard';
import SupervisorDashboard from '@/components/dashboard/SupervisorDashboard';
import CreatorDashboard from '@/components/dashboard/CreatorDashboard';
import Header from '@/components/ui/Header';
import LoginPage from '@/components/auth/LoginPage';
import '@/lib/i18n';

type Page = 'board' | 'dashboard';

function FullPageMessage({
  title,
  description,
  tone = 'neutral',
}: {
  title: string;
  description: string;
  tone?: 'neutral' | 'error';
}) {
  return (
    <div
      style={{
        minHeight: 'calc(100vh - 56px)',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: '#fff',
          border: `1px solid ${tone === 'error' ? '#f0b4b4' : '#ddd6c8'}`,
          borderRadius: '18px',
          padding: '28px',
          textAlign: 'center',
          boxShadow: '0 18px 40px rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ margin: '0 0 10px', color: '#2f2a22' }}>{title}</h2>
        <p style={{ margin: 0, color: tone === 'error' ? '#a33d3d' : '#6e6555' }}>
          {description}
        </p>
      </div>
    </div>
  );
}

function BoardPage() {
  const { data, isLoading, isFetching, error } = useDocuments();
  const { rankedDocuments } = usePriorityScore(data ?? []);

  if (isLoading) {
    return (
      <FullPageMessage
        title="Memuat dokumen"
        description="Mengambil data terbaru dari FastAPI."
      />
    );
  }

  if (error) {
    return (
      <FullPageMessage
        title="Gagal memuat dokumen"
        description="Periksa backend FastAPI, koneksi database, atau VITE_API_URL."
        tone="error"
      />
    );
  }

  return (
    <>
      {isFetching && (
        <div
          style={{
            position: 'fixed',
            top: '68px',
            right: '20px',
            zIndex: 999,
            padding: '8px 10px',
            borderRadius: '10px',
            background: '#f3ead9',
            border: '1px solid #decda8',
            color: '#6a5830',
            fontSize: '12px',
          }}
        >
          Sinkronisasi data...
        </div>
      )}
      <KanbanBoard documents={rankedDocuments} />
    </>
  );
}

function DashboardPage() {
  const { data } = useDocuments();
  const { role, userId } = useAuthStore();
  const documents = data ?? [];

  if (role === 'supervisor' || role === 'admin') {
    return <SupervisorDashboard documents={documents} />;
  }

  return <CreatorDashboard documents={documents} userId={userId} />;
}

export default function App() {
  const [page, setPage] = useState<Page>('board');
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <Header page={page} onPageChange={setPage} />
      {page === 'board' ? <BoardPage /> : <DashboardPage />}
    </div>
  );
}