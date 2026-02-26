import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UsageState {
  limit: number;
  remaining: number;
  lastReset: string;
  decrement: () => void;
  reset: () => void;
  checkReset: () => void;
}

export const useUsageStore = create<UsageState>()(
  persist(
    (set, get) => ({
      limit: 10,
      remaining: 10,
      lastReset: new Date().toISOString().split('T')[0],

      decrement: () => {
        set((state) => ({
          remaining: Math.max(0, state.remaining - 1)
        }));
      },

      reset: () => {
        set({
          remaining: 10,
          lastReset: new Date().toISOString().split('T')[0]
        });
      },

      checkReset: () => {
        const today = new Date().toISOString().split('T')[0];
        if (get().lastReset !== today) {
          get().reset();
        }
      }
    }),
    {
      name: 'usage-storage'
    }
  )
);
