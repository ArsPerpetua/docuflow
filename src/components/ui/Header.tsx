import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';

type Page = 'board' | 'dashboard';

interface Props {
  page: Page;
  onPageChange: (p: Page) => void;
}

export default function Header({ page, onPageChange }: Props) {
  const { t, i18n } = useTranslation();
  const { role, name, logout } = useAuthStore();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        height: '56px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '32px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>D</span>
        </div>
        <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '-0.3px' }}>
          DocuFlow
        </span>
      </div>

      <nav style={{ display: 'flex', gap: '2px' }}>
        {(['board', 'dashboard'] as Page[]).map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: page === p ? 'var(--bg-page)' : 'transparent',
              fontSize: '13px',
              fontWeight: page === p ? 500 : 400,
              color: page === p ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {t(`nav.${p}`)}
          </button>
        ))}
      </nav>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
        <div style={{ fontSize: '12px', color: '#5a5246' }}>{name}</div>

        <div
          style={{
            fontSize: '11px',
            fontWeight: 500,
            padding: '3px 10px',
            borderRadius: '20px',
            background: role === 'supervisor' ? 'var(--blue-bg)' : 'var(--green-bg)',
            color: role === 'supervisor' ? 'var(--blue)' : 'var(--green)',
            border: `1px solid ${role === 'supervisor' ? '#B5D4F4' : '#9FE1CB'}`,
          }}
        >
          {role === 'supervisor' ? 'Supervisor' : role === 'admin' ? 'Admin' : 'Creator'}
        </div>

        <button
          onClick={() => i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id')}
          aria-label="Switch language"
          style={{
            fontSize: '12px',
            fontWeight: 500,
            padding: '5px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            background: 'var(--bg-white)',
            color: 'var(--text-secondary)',
          }}
        >
          {i18n.language === 'id' ? 'EN' : 'ID'}
        </button>

        <button
          onClick={logout}
          style={{
            fontSize: '12px',
            fontWeight: 500,
            padding: '5px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid #d7c7c7',
            background: '#fff6f6',
            color: '#9e3d3d',
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}