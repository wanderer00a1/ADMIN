'use client';

import { memo, useCallback, useState } from 'react';
import Link from 'next/link';
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, Paper, TextField, Box,
  Chip, Avatar, Skeleton, Typography, InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { User } from '@/types/user';

interface Props {
  users: User[];
  total: number;
  page: number;
  limit: number;
  search: string;
  loading: boolean;
  onPageChange: (e: unknown, page: number) => void;
  onSearch: (q: string) => void;
}

/**
 * React.memo — prevents re-render if parent re-renders but props haven't changed.
 * Useful here because the store updates may not always affect this component's props.
 */
const UsersTable = memo(function UsersTable({
  users, total, page, limit, search, loading, onPageChange, onSearch,
}: Props) {
  const [searchInput, setSearchInput] = useState(search);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  }, []);

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
  }, [searchInput, onSearch]);

  return (
    <Box>
  
      <Box component="form" onSubmit={handleSearchSubmit} sx={{ mb: 2 }}>
        <TextField
          value={searchInput}
          onChange={handleSearchChange}
          placeholder="Search by name, email…"
          size="small"
          sx={{ width: { xs: '100%', sm: 320 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Email</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Gender</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Phone</TableCell>
                <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: limit }).map((_, i) => (
                    <TableRow key={i}>
                      {[1, 2, 3, 4, 5].map((c) => (
                        <TableCell key={c}><Skeleton variant="text" /></TableCell>
                      ))}
                    </TableRow>
                  ))
                : users.length === 0
                ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">No users found.</Typography>
                    </TableCell>
                  </TableRow>
                )
                : users.map((user) => (
                    <TableRow
                      key={user.id}
                      hover
                      component={Link}
                      href={`/dashboard/users/${user.id}`}
                      sx={{ textDecoration: 'none', cursor: 'pointer' }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar src={user.image} alt={user.firstName} sx={{ width: 36, height: 36 }} />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {user.firstName} {user.lastName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              @{user.username}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                        <Typography variant="body2">{user.email}</Typography>
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                        <Chip
                          label={user.gender}
                          size="small"
                          color={user.gender === 'female' ? 'secondary' : 'primary'}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                        <Typography variant="body2">{user.phone}</Typography>
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                        <Typography variant="body2">{user.company?.name}</Typography>
                      </TableCell>
                    </TableRow>
                  ))
              }
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={total}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[10]}
          onPageChange={onPageChange}
        />
      </Paper>
    </Box>
  );
});

export default UsersTable;
