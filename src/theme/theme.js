import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#5B5BD6', light: '#7C7CE8', dark: '#4848B8' },
    background: { default: '#F2F2F0', paper: '#FFFFFF' },
    text: { primary: '#1A1A2E', secondary: '#5A5A7A' },
    success: { main: '#22C55E' },
    warning: { main: '#F59E0B' },
    error: { main: '#EF4444' },
    accent: { main: '#E8E8FF' },
    star: { main: '#FBBF24' },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Sora", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Sora", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Sora", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Sora", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Sora", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Sora", sans-serif', fontWeight: 600 },
    button: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  shadows: [
    'none',
    '0 1px 3px rgba(91,91,214,0.08)',
    '0 4px 12px rgba(91,91,214,0.10)',
    '0 8px 24px rgba(91,91,214,0.12)',
    '0 12px 32px rgba(91,91,214,0.14)',
    '0 16px 40px rgba(91,91,214,0.16)',
    '0 20px 48px rgba(91,91,214,0.18)',
    '0 24px 56px rgba(91,91,214,0.20)',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 4px 12px rgba(0,0,0,0.10)',
    '0 8px 24px rgba(0,0,0,0.12)',
    '0 12px 32px rgba(0,0,0,0.14)',
    '0 16px 40px rgba(0,0,0,0.16)',
    '0 20px 48px rgba(0,0,0,0.18)',
    '0 24px 56px rgba(0,0,0,0.20)',
    '0 28px 64px rgba(0,0,0,0.22)',
    '0 32px 72px rgba(0,0,0,0.24)',
    '0 36px 80px rgba(0,0,0,0.26)',
    '0 40px 88px rgba(0,0,0,0.28)',
    '0 44px 96px rgba(0,0,0,0.30)',
    '0 48px 104px rgba(0,0,0,0.32)',
    '0 52px 112px rgba(0,0,0,0.34)',
    '0 56px 120px rgba(0,0,0,0.36)',
    '0 60px 128px rgba(0,0,0,0.38)',
    '0 64px 136px rgba(0,0,0,0.40)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, padding: '10px 24px', fontWeight: 600 },
        containedPrimary: {
          background: 'linear-gradient(135deg, #5B5BD6 0%, #7C7CE8 100%)',
          boxShadow: '0 4px 14px rgba(91,91,214,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #4848B8 0%, #5B5BD6 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #E2E2F0',
          boxShadow: '0 4px 12px rgba(91,91,214,0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': { borderRadius: 10 },
        },
      },
    },
  },
});

export default theme;
