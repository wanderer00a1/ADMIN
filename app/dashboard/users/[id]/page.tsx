'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Box, CircularProgress, Typography } from '@mui/material';
import UserCard from '@/components/users/UserCard';
import useUsersStore from '@/store/usersStore';
import { User } from '@/types/user';

export default function UserDetailPage() {
  const { id } = useParams();
  const loadUserById = useUsersStore((s) => s.loadUserById);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await loadUserById(Number(id));
      setUser(data);
      setLoading(false);
    }
    load();
  }, [id, loadUserById]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Typography>User not found.</Typography>;
  }

  return <UserCard user={user} />;
}
