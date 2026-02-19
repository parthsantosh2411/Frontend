import React from 'react';
import { Box, Typography } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

export default function ThankYou() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F2F2F0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        px: 2,
      }}
    >
      {/* Confetti dots */}
      {Array.from({ length: 10 }).map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: { xs: 6, md: 8 },
            height: { xs: 6, md: 8 },
            borderRadius: '50%',
            bgcolor: [
              '#5B5BD6',
              '#7C7CE8',
              '#22C55E',
              '#FBBF24',
              '#E8E8FF',
              '#F59E0B',
              '#EF4444',
              '#5B5BD6',
              '#22C55E',
              '#7C7CE8',
            ][i],
            left: `${10 + i * 9}%`,
            bottom: '-10px',
            opacity: 0.7,
            animation: `confettiFloat ${3 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
            '@keyframes confettiFloat': {
              '0%': { transform: 'translateY(0) rotate(0deg)', opacity: 0 },
              '20%': { opacity: 0.7 },
              '100%': {
                transform: `translateY(-${400 + i * 30}px) rotate(${180 + i * 40}deg)`,
                opacity: 0,
              },
            },
          }}
        />
      ))}

      {/* Brand logo */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 5 }}>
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

      {/* Animated checkmark */}
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #5B5BD6 0%, #7C7CE8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
          animation: 'checkScaleIn 0.5s ease-out',
          '@keyframes checkScaleIn': {
            '0%': { transform: 'scale(0)', opacity: 0 },
            '60%': { transform: 'scale(1.15)' },
            '100%': { transform: 'scale(1)', opacity: 1 },
          },
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          style={{
            animation: 'drawCheck 0.4s ease-out 0.3s both',
          }}
        >
          <style>
            {`
              @keyframes drawCheck {
                0% { stroke-dashoffset: 40; opacity: 0; }
                50% { opacity: 1; }
                100% { stroke-dashoffset: 0; opacity: 1; }
              }
            `}
          </style>
          <path
            d="M10 20L17 27L30 13"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="40"
            strokeDashoffset="0"
          />
        </svg>
      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          textAlign: 'center',
          mb: 1,
          color: '#1A1A2E',
        }}
      >
        Thank you for your feedback.
      </Typography>
      <Typography
        sx={{
          fontSize: 16,
          color: '#5A5A7A',
          textAlign: 'center',
          mb: 1,
        }}
      >
        Your time helps us improve.
      </Typography>
      <Typography
        sx={{
          fontSize: 13,
          color: '#8A8AAA',
          textAlign: 'center',
        }}
      >
        This window can now be closed.
      </Typography>
    </Box>
  );
}
