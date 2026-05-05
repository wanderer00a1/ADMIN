import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import Link from 'next/link';

const tiles = [
  { label: 'Users', description: 'Browse, search and view all users', href: '/dashboard/users', icon: <PeopleIcon sx={{ fontSize: 40, color: 'primary.main' }} />, color: '#EEF2FF' },
  { label: 'Products', description: 'Browse, filter and view all products', href: '/dashboard/products', icon: <InventoryIcon sx={{ fontSize: 40, color: 'secondary.main' }} />, color: '#E8F5E9' },
];

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Welcome to the admin panel.
      </Typography>

      <Grid container spacing={3}>
        {tiles.map(({ label, description, href, icon, color }) => (
          <Grid item xs={12} sm={6} md={4} key={label}>
            <Card
              component={Link}
              href={href}
              sx={{
                textDecoration: 'none',
                display: 'block',
                transition: 'transform 0.15s, box-shadow 0.15s',
                '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    width: 64, height: 64, borderRadius: 3,
                    bgcolor: color, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', mb: 2,
                  }}
                >
                  {icon}
                </Box>
                <Typography variant="h6">{label}</Typography>
                <Typography variant="body2" color="text.secondary">{description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
