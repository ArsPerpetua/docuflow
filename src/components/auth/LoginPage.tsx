import { useState } from 'react';
import { useUsers } from '@/hooks/useUsers';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const { data: users = [], isLoading, error } = useUsers();
  const { login } = useAuthStore();
  const [selectedUserId, setSelectedUserId] = useState('');

  const selectedUser = users.find((user) => user.id === selectedUserId);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(circle at top, #f5f1e8 0%, #ece6d8 45%, #e4dece 100%)',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(255,255,255,0.92)',
          border: '1px solid #d9d1bf',
          borderRadius: '20px',
          boxShadow: '0 24px 60px rgba(67, 55, 28, 0.12)',
          padding: '28px',
        }}
      >
        <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: '#8b7f68', margin: 0 }}>
          DOCUFLOW
        </p>
        <h1 style={{ fontSize: '28px', margin: '8px 0 10px', color: '#2f2a22' }}>
          Login
        </h1>
        <p style={{ fontSize: '14px', color: '#6f6758', marginBottom: '20px' }}>
          Pilih user untuk masuk ke sistem dan gunakan role sesuai data backend.
        </p>

        <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', color: '#514a3f' }}>
          User
        </label>
        <select
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 14px',
            borderRadius: '12px',
            border: '1px solid #cfc5af',
            background: '#fffdf8',
            marginBottom: '14px',
            fontSize: '14px',
          }}
        >
          <option value="">Pilih user</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} - {user.role}
            </option>
          ))}
        </select>

        {selectedUser && (
          <div
            style={{
              background: '#f7f2e8',
              border: '1px solid #e4d9bf',
              borderRadius: '12px',
              padding: '12px 14px',
              marginBottom: '16px',
              fontSize: '13px',
              color: '#4f4739',
            }}
          >
            <div>{selectedUser.email}</div>
            <div>{selectedUser.department}</div>
          </div>
        )}

        <button
          onClick={() => selectedUser && login(selectedUser)}
          disabled={!selectedUser || isLoading}
          style={{
            width: '100%',
            padding: '12px 14px',
            borderRadius: '12px',
            border: 'none',
            background: selectedUser ? '#1f6f5f' : '#bcb5a7',
            color: 'white',
            fontSize: '14px',
            fontWeight: 600,
            cursor: selectedUser ? 'pointer' : 'not-allowed',
          }}
        >
          {isLoading ? 'Memuat user...' : 'Masuk'}
        </button>

        {error && (
          <p style={{ marginTop: '14px', color: '#b23a3a', fontSize: '13px' }}>
            Gagal mengambil user dari FastAPI.
          </p>
        )}
      </div>
    </div>
  );
}