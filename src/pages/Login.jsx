import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  CircularProgress,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await login(email, password);
      setLoading(false);
      if (result.success) {
        toast.success('Signed in successfully!');
        if (result.challengeRequired) {
          navigate('/otp-verify');
        } else {
          // No MFA — go straight to dashboard
          navigate('/dashboard');
        }
      } else {
        toast.error(result.error || 'Invalid email or password');
      }
    } catch (err) {
      setLoading(false);
      toast.error('Sign-in failed. Please try again.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F2F2F0' }}>
      <Navbar />
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 64px)',
          px: 2,
          py: 4,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 480 }}>
          <Card sx={{ borderRadius: 4, boxShadow: '0 8px 24px rgba(91,91,214,0.12)' }}>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <StarRoundedIcon sx={{ color: '#5B5BD6', fontSize: 28 }} />
                <Typography
                  sx={{
                    fontFamily: '"Sora", sans-serif',
                    fontWeight: 700,
                    fontSize: 20,
                    color: '#1A1A2E',
                  }}
                >
                  ReviewPulse
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mt: 2, mb: 0.5 }}>
                Welcome back
              </Typography>
              <Typography sx={{ color: '#5A5A7A', mb: 3, fontSize: 14 }}>
                Sign in to your brand dashboard
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  sx={{ mb: 3 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  size="large"
                  disabled={loading}
                  sx={{ mb: 2, height: 48 }}
                >
                  {loading ? (
                    <CircularProgress size={22} sx={{ color: '#fff' }} />
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </Box>

              <Typography
                sx={{ textAlign: 'center', fontSize: 13, color: '#5A5A7A' }}
              >
                New to ReviewPulse? Contact your brand admin.
              </Typography>
            </CardContent>
          </Card>

          {/* Demo Accounts Helper */}
          <Card
            sx={{
              mt: 2,
              borderRadius: 3,
              border: '1px solid #E2E2F0',
              boxShadow: 'none',
              bgcolor: '#FAFAFF',
            }}
          >
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Box
                onClick={() => setShowDemo(!showDemo)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 18, color: '#5B5BD6' }} />
                <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#5B5BD6', flex: 1 }}>
                  Demo Accounts
                </Typography>
                {showDemo ? (
                  <ExpandLessIcon sx={{ fontSize: 18, color: '#5B5BD6' }} />
                ) : (
                  <ExpandMoreIcon sx={{ fontSize: 18, color: '#5B5BD6' }} />
                )}
              </Box>
              <Collapse in={showDemo}>
                <Table size="small" sx={{ mt: 1 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontSize: 11, fontWeight: 600, color: '#5A5A7A', py: 0.5 }}>
                        Email
                      </TableCell>
                      <TableCell sx={{ fontSize: 11, fontWeight: 600, color: '#5A5A7A', py: 0.5 }}>
                        Password
                      </TableCell>
                      <TableCell sx={{ fontSize: 11, fontWeight: 600, color: '#5A5A7A', py: 0.5 }}>
                        Role
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { e: 'superadmin@reviewpulse.com', p: 'super123', r: 'SUPER_ADMIN' },
                      { e: 'alex.morgan@sonicwave.com', p: 'sonic123', r: 'BRAND_ADMIN' },
                      { e: 'jordan.lee@sonicwave.com', p: 'viewer123', r: 'BRAND_VIEWER' },
                      { e: 'maya.chen@pureglow.com', p: 'pure123', r: 'BRAND_ADMIN' },
                      { e: 'casey.williams@urbannest.com', p: 'urban123', r: 'BRAND_ADMIN' },
                    ].map((acc) => (
                      <TableRow key={acc.e} hover sx={{ cursor: 'pointer' }} onClick={() => { setEmail(acc.e); setPassword(acc.p); }}>
                        <TableCell sx={{ fontSize: 11, fontFamily: '"JetBrains Mono"', py: 0.5 }}>
                          {acc.e}
                        </TableCell>
                        <TableCell sx={{ fontSize: 11, fontFamily: '"JetBrains Mono"', py: 0.5 }}>
                          {acc.p}
                        </TableCell>
                        <TableCell sx={{ fontSize: 11, py: 0.5 }}>{acc.r}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Typography sx={{ fontSize: 11, color: '#5A5A7A', mt: 1 }}>
                  Mock OTP: <strong>123456</strong> · Click a row to autofill
                </Typography>
              </Collapse>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
