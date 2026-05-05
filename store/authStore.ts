import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  username: string | null;
  setToken: (token: string, username: string) => void;
  clearToken: () => void;
}


const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      username: null,

      setToken: (token, username) => set({ token, username }),

      clearToken: () => set({ token: null, username: null }),
    }),
    {
      name: 'auth-storage', 
    }
  )
);

export default useAuthStore;
