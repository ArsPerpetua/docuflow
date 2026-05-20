import { useQuery } from '@tanstack/react-query';
import type { User, UserRole } from '@/types/document.types';

type UserApi = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
};

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000').replace(/\/+$/, '');

function mapUser(user: UserApi): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
  };
}

async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE_URL}/api/users/`);
  if (!res.ok) {
    throw new Error('Gagal mengambil data user');
  }

  const data: UserApi[] = await res.json();
  return data.map(mapUser);
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
}