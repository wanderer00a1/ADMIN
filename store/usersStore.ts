import { create } from 'zustand';
import { User, UsersResponse } from '@/types/user';
import { fetchUsers, searchUsers, fetchUserById } from '@/lib/api';

interface UsersState {
  users: User[];
  total: number;
  page: number;
  limit: number;
  search: string;
  loading: boolean;
  error: string | null;


  cache: Record<string, UsersResponse>;

  setPage: (page: number) => void;
  setSearch: (q: string) => void;
  loadUsers: () => Promise<void>;
  loadUserById: (id: number) => Promise<User | null>;
}

const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  page: 0,
  limit: 10,
  search: '',
  loading: false,
  error: null,
  cache: {},

  setPage: (page) => {
    set({ page });
    get().loadUsers();
  },

  setSearch: (search) => {

    set({ search, page: 0, cache: {} });
    get().loadUsers();
  },

  loadUsers: async () => {
    const { page, limit, search, cache } = get();
    const cacheKey = `${search}:${page}`;


    if (cache[cacheKey]) {
      const cached = cache[cacheKey];
      set({ users: cached.users, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const skip = page * limit;
      const data = search
        ? await searchUsers(search, limit, skip) as UsersResponse
        : await fetchUsers(limit, skip) as UsersResponse;


      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: { ...state.cache, [cacheKey]: data },
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },


  loadUserById: async (id) => {
    try {
      return await fetchUserById(id) as User;
    } catch {
      return null;
    }
  },
}));

export default useUsersStore;
