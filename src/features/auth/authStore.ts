import { create } from 'zustand';
import { MOCK_USER } from '../../mock/data';

interface AuthState {
  isAuthenticated: boolean;
  user: typeof MOCK_USER | null;
  turnsLeft: number;
  login: () => Promise<void>;
  logout: () => void;
  decrementTurns: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  turnsLeft: 5,
  login: async () => {
    // Simulate login
    set({ isAuthenticated: true, user: MOCK_USER, turnsLeft: 999 });
  },
  logout: () => {
    set({ isAuthenticated: false, user: null, turnsLeft: 5 });
  },
  decrementTurns: () => {
    set((state) => ({ 
      turnsLeft: Math.max(0, state.turnsLeft - 1) 
    }));
  },
}));
