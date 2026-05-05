import { useCallback, useEffect } from 'react';
import useUsersStore from '@/store/usersStore';


export function useUsers() {
  const {
    users, total, page, limit, search, loading, error,
    loadUsers, setPage, setSearch,
  } = useUsersStore();

 
  useEffect(() => {
    if (users.length === 0) loadUsers();
  }, []); 

  const handlePageChange = useCallback(
    (_: unknown, newPage: number) => setPage(newPage),
    [setPage]
  );

  const handleSearch = useCallback(
    (q: string) => setSearch(q),
    [setSearch]
  );

  return {
    users,
    total,
    page,
    limit,
    search,
    loading,
    error,
    handlePageChange,
    handleSearch,
  };
}
