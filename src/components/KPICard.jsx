import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';

export default function KPICard({ title, value, subtitle, icon, trend, color }) {
  const iconColor = color || '#5B5BD6';

  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 200,
        transition: 'transform 200ms ease, box-shadow 200ms ease',
        cursor: 'default',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(91,91,214,0.14)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${iconColor}26`,
            mb: 1.5,
          }}
        >
          {icon &&
            React.cloneElement(icon, {
              sx: { fontSize: 22, color: iconColor },
            })}
        </Box>
        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            fontSize: 28,
            color: '#1A1A2E',
            lineHeight: 1.2,
          }}
        >
          {value}
        </Typography>
        <Typography
          sx={{
            fontSize: 13,
            color: '#5A5A7A',
            mt: 0.5,
            fontWeight: 500,
          }}
        >
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
          {subtitle && (
            <Typography sx={{ fontSize: 12, color: '#5A5A7A' }}>
              {subtitle}
            </Typography>
          )}
          {trend && (
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: trend.startsWith('+') ? '#22C55E' : '#EF4444',
                bgcolor: trend.startsWith('+') ? '#DCFCE7' : '#FEE2E2',
                px: 1,
                py: 0.25,
                borderRadius: 1,
              }}
            >
              {trend}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
