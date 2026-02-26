import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  signature?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateSignature: (signature: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email, _) => {
        // Mock API call delay
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const mockUser = {
          id: '1',
          email,
          name: email.split('@')[0],
          signature: `Best regards,\n[Your Name]`
        };
        
        set({
          user: mockUser,
          token: 'mock-jwt-token',
          isAuthenticated: true,
        });
      },
      register: async (name, email, _) => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const mockUser = {
          id: '1',
          email,
          name,
          signature: `مع أطيب التحيات،\n${name}`
        };
        
        set({
          user: mockUser,
          token: 'mock-jwt-token',
          isAuthenticated: true,
        });
      },
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
      updateSignature: (signature) => {
        set((state) => ({
          user: state.user ? { ...state.user, signature } : null
        }));
      }
    }),
    {
      name: 'auth-storage',
    }
  )
);
