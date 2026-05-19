import { create } from 'zustand';
import type { UserRole } from '@/types/document.types';

interface AuthState {
  isAuthenticated: boolean;
  userId: string;
  name: string;
  role: UserRole;
  login: (user: { id: string; name: string; role: UserRole }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  userId: '',
  name: '',
  role: 'document_creator',
  login: (user) =>
    set({
      isAuthenticated: true,
      userId: user.id,
      name: user.name,
      role: user.role,
    }),
  logout: () =>
    set({
      isAuthenticated: false,
      userId: '',
      name: '',
      role: 'document_creator',
    }),
}));