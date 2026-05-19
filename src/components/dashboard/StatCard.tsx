interface Props {
  label: string;
  value: number | string;
  accent?: string;
}

export default function StatCard({ label, value, accent }: Props) {
  return (
    <div
      style={{
        background: 'var(--bg-white)',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        flex: 1,
        minWidth: '140px',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <p
        style={{
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.4px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          marginBottom: '10px',
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: '32px',
          fontWeight: 600,
          letterSpacing: '-1px',
          color: accent ?? 'var(--text-primary)',
          lineHeight: 1,
        }}
      >
        {value}
      </p>
    </div>
  );
}