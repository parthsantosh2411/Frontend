import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import logo from '../assets/images/logo2.png';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, otpVerified, user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const loggedIn = isAuthenticated && otpVerified;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = loggedIn
    ? [
        { label: 'Dashboard', to: '/dashboard' },
        ...(user?.role === 'BRAND_ADMIN'
          ? [{ label: 'Manage Users', to: '/manage-users' }]
          : []),
      ]
    : [
        { label: 'Home', to: '/' },
        { label: 'Login', to: '/login' },
      ];

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: scrolled ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.92)',
          backdropFilter: scrolled ? 'blur(16px)' : 'blur(8px)',
          borderBottom: '1px solid #E2E2F0',
          boxShadow: scrolled ? '0 4px 24px rgba(91,91,214,0.10)' : 'none',
          zIndex: 1000,
          height: 64,
          transition: 'background 0.3s, backdrop-filter 0.3s, box-shadow 0.3s',
          animation: 'fadeSlideDown 0.5s ease both',
          '@keyframes fadeSlideDown': {
            from: { opacity: 0, transform: 'translateY(-16px)' },
            to:   { opacity: 1, transform: 'translateY(0)' },
          },
        }}
      >
        <Toolbar sx={{ height: 64, maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: 1.5,
              mr: 'auto',
              cursor: 'pointer',
              '&:hover img': { transform: 'scale(1.05)' },
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="ReviewPulse Logo"
              sx={{
                height: 42,
                width: 'auto',
                transition: 'transform 0.2s ease',
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Sora", sans-serif',
                fontWeight: 700,
                color: '#1A1A2E',
                fontSize: 20,
                display: { xs: 'none', sm: 'block' },
              }}
            >
              ReviewPulse
            </Typography>
          </Box>

          {isMobile ? (
            <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: '#1A1A2E' }}>
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  sx={{ color: '#5A5A7A', fontWeight: 500, fontSize: 15 }}
                >
                  {item.label}
                </Button>
              ))}
              {loggedIn ? (
                <Button
                  onClick={handleLogout}
                  sx={{ color: '#5A5A7A', fontWeight: 500, fontSize: 15 }}
                >
                  Logout
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  component={RouterLink}
                  to="/login"
                  sx={{ ml: 1 }}
                >
                  Get Started
                </Button>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, pt: 2 } }}
      >
        <Box sx={{ px: 2, pb: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <StarRoundedIcon sx={{ color: '#5B5BD6', fontSize: 24 }} />
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 18 }}>
            ReviewPulse
          </Typography>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component={RouterLink}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
          {loggedIn ? (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setDrawerOpen(false);
                  handleLogout();
                }}
              >
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          ) : (
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to="/login"
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary="Get Started" />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
}
