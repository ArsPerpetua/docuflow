interface Props {
  message: string;
  type: 'success' | 'error';
}

export default function Toast({ message, type }: Props) {
  return (
    <div
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 1000,
        minWidth: '260px',
        maxWidth: '360px',
        padding: '12px 14px',
        borderRadius: '14px',
        color: '#fff',
        background: type === 'success' ? '#176b57' : '#b33b3b',
        boxShadow: '0 14px 32px rgba(0,0,0,0.18)',
        fontSize: '13px',
        fontWeight: 500,
      }}
    >
      {message}
    </div>
  );
}