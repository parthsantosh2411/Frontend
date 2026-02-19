import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import MarkEmailReadRoundedIcon from '@mui/icons-material/MarkEmailReadRounded';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function OTPVerify() {
  const { user, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [resendTimer, setResendTimer] = useState(45);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const t = setTimeout(() => setResendTimer((p) => p - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendTimer]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      toast.error('Please enter the full 6-digit code');
      return;
    }
    setLoading(true);
    try {
      const result = await verifyOtp(code);
      setLoading(false);
      if (result.success) {
        toast.success('Verified!');
        navigate('/dashboard');
      } else {
        toast.error(result.error || 'Incorrect code. Please try again.');
        setShake(true);
        setTimeout(() => setShake(false), 600);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setLoading(false);
      toast.error('Verification failed. Please try again.');
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = () => {
    setResendTimer(45);
    toast.success('New code sent!');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F2F2F0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 440 }}>
        <Card sx={{ borderRadius: 4, boxShadow: '0 8px 24px rgba(91,91,214,0.12)' }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 }, textAlign: 'center' }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                bgcolor: '#E8E8FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <MarkEmailReadRoundedIcon sx={{ fontSize: 32, color: '#5B5BD6' }} />
            </Box>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Check your inbox
            </Typography>
            <Typography sx={{ color: '#5A5A7A', fontSize: 14, mb: 3 }}>
              We've sent a 6-digit verification code to{' '}
              <strong>{user?.email || 'your email'}</strong>
            </Typography>

            {/* OTP Input */}
            <Box
              sx={{
                display: 'flex',
                gap: 1,
                justifyContent: 'center',
                mb: 3,
                animation: shake ? 'shakeOtp 0.5s ease-in-out' : 'none',
                '@keyframes shakeOtp': {
                  '0%, 100%': { transform: 'translateX(0)' },
                  '10%, 50%, 90%': { transform: 'translateX(-6px)' },
                  '30%, 70%': { transform: 'translateX(6px)' },
                },
              }}
              onPaste={handlePaste}
            >
              {otp.map((digit, i) => (
                <Box
                  key={i}
                  component="input"
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  sx={{
                    width: 52,
                    height: 52,
                    textAlign: 'center',
                    fontSize: 22,
                    fontWeight: 700,
                    fontFamily: '"Sora", sans-serif',
                    border: '2px solid',
                    borderColor: digit ? '#5B5BD6' : '#E2E2F0',
                    borderRadius: 2,
                    outline: 'none',
                    transition: 'border-color 200ms, box-shadow 200ms',
                    bgcolor: '#fff',
                    color: '#1A1A2E',
                    '&:focus': {
                      borderColor: '#5B5BD6',
                      boxShadow: '0 0 0 3px rgba(91,91,214,0.15)',
                    },
                  }}
                />
              ))}
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={loading || otp.join('').length !== 6}
              onClick={handleSubmit}
              sx={{ mb: 2, height: 48 }}
            >
              {loading ? (
                <CircularProgress size={22} sx={{ color: '#fff' }} />
              ) : (
                'Verify Code'
              )}
            </Button>

            <Typography sx={{ fontSize: 13, color: '#5A5A7A' }}>
              {resendTimer > 0 ? (
                <>
                  Didn't receive it? Resend in{' '}
                  <strong>
                    0:{resendTimer.toString().padStart(2, '0')}
                  </strong>
                </>
              ) : (
                <>
                  Didn't receive it?{' '}
                  <Typography
                    component="span"
                    onClick={handleResend}
                    sx={{
                      color: '#5B5BD6',
                      fontWeight: 600,
                      cursor: 'pointer',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Resend Code
                  </Typography>
                </>
              )}
            </Typography>

            <Box sx={{ mt: 3 }}>
              <Typography
                component={RouterLink}
                to="/login"
                sx={{
                  fontSize: 13,
                  color: '#5A5A7A',
                  textDecoration: 'none',
                  '&:hover': { color: '#5B5BD6' },
                }}
              >
                ← Back to login
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
