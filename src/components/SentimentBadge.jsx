import React from 'react';
import { Chip } from '@mui/material';

const CONFIG = {
  positive: { bg: '#DCFCE7', color: '#166534', label: '● Positive' },
  neutral: { bg: '#FEF9C3', color: '#854D0E', label: '● Neutral' },
  negative: { bg: '#FEE2E2', color: '#991B1B', label: '● Negative' },
};

export default function SentimentBadge({ sentiment, size = 'md' }) {
  const cfg = CONFIG[sentiment] || CONFIG.neutral;
  return (
    <Chip
      label={cfg.label}
      size={size === 'sm' ? 'small' : 'medium'}
      sx={{
        bgcolor: cfg.bg,
        color: cfg.color,
        fontWeight: 600,
        fontSize: size === 'sm' ? 11 : 13,
        border: 'none',
        height: size === 'sm' ? 24 : 28,
      }}
    />
  );
}
