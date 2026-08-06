import { create } from 'zustand';

export type UserRole = 'citizen' | 'authority' | 'hospital' | 'shelter' | 'admin';

interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

interface AuthStore {
  user: AuthUser | null;
  isAuthenticated: boolean;
  role: UserRole | null;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  role: null,

  login: (user) => set({ user, isAuthenticated: true, role: user.role }),
  logout: () => set({ user: null, isAuthenticated: false, role: null }),
}));
