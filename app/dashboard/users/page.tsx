'use client';

import { Typography, Box } from '@mui/material';
import UsersTable from '@/components/users/UsersTable';
import { useUsers } from '@/hooks/useUsers';

export default function UsersPage() {
  const {
    users, total, page, limit, search, loading,
    handlePageChange, handleSearch,
  } = useUsers();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Users</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        {total} users total — click a row to view full details.
      </Typography>
      <UsersTable
        users={users}
        total={total}
        page={page}
        limit={limit}
        search={search}
        loading={loading}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
      />
    </Box>
  );
}
