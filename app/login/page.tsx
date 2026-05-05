import LoginForm from '@/components/auth/LoginForm';
import { Box } from '@mui/material';

export const metadata = { title: 'Login — Help Study Abroad' };

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 50%, #003C8F 100%)',
      }}
    >
      <LoginForm />
    </Box>
  );
}
