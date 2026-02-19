import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Chip,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Avatar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import logo from '../assets/images/logo2.png';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { MOCK_USER_LIST, BRANDS } from '../mock/mockData';
import { usersAPI } from '../services/api';

const SIDEBAR_WIDTH = 240;

export default function ManageUsers() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const brand = user?.brand || 'SonicWave Audio';
  const brandColor = BRANDS[brand]?.color || '#5B5BD6';

  const [users, setUsers] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'BRAND_VIEWER' });
  const [errors, setErrors] = useState({});

  // Fetch users from API, fallback to mock
  useEffect(() => {
    let cancelled = false;
    async function fetchUsers() {
      try {
        const res = await usersAPI.getUsers(brand);
        if (!cancelled && res.data?.users) {
          setUsers(res.data.users);
        }
      } catch {
        // API not available — use mock data
        if (!cancelled) {
          setUsers(MOCK_USER_LIST[brand] || []);
        }
      }
    }
    fetchUsers();
    return () => { cancelled = true; };
  }, [brand]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleRemove = async (id) => {
    try {
      await usersAPI.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('User removed');
    } catch {
      // Fallback — remove locally
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('User removed');
    }
  };

  const validate = () => {
    const errs = {};
    if (!newUser.name.trim()) errs.name = 'Name is required';
    if (!newUser.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email)) errs.email = 'Invalid email format';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddUser = async () => {
    if (!validate()) return;
    try {
      const res = await usersAPI.createUser({
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        brand,
      });
      const created = res.data?.user || {
        id: Date.now(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers((prev) => [...prev, created]);
      setDialogOpen(false);
      setNewUser({ name: '', email: '', role: 'BRAND_VIEWER' });
      setErrors({});
      toast.success('User added successfully');
    } catch (err) {
      // Fallback — add locally
      const created = {
        id: Date.now(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers((prev) => [...prev, created]);
      setDialogOpen(false);
      setNewUser({ name: '', email: '', role: 'BRAND_VIEWER' });
      setErrors({});
      toast.success('User added successfully');
    }
  };

  const sidebar = (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#fff',
        borderRight: '1px solid #E2E2F0',
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 2.5,
          borderBottom: '1px solid #E2E2F0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1.5,
          bgcolor: '#FAFAFE',
        }}
      >
        <Box
          component="img"
          src={logo}
          alt="ReviewPulse"
          sx={{
            height: 52,
            width: 'auto',
            cursor: 'pointer',
            transition: 'transform 0.25s ease',
            '&:hover': { transform: 'scale(1.08) rotate(-3deg)' },
          }}
          onClick={() => navigate('/dashboard')}
        />
        <Chip
          label={brand}
          size="small"
          sx={{
            bgcolor: '#5B5BD6',
            color: 'white',
            fontWeight: 600,
            fontSize: 11.5,
            height: 24,
            '& .MuiChip-label': { px: 1.5 },
          }}
        />
      </Box>
      <List sx={{ flex: 1, px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton
            component={RouterLink}
            to="/dashboard"
            sx={{ borderRadius: 2, mb: 0.5 }}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <DashboardRoundedIcon sx={{ fontSize: 20, color: '#5A5A7A' }} />
            </ListItemIcon>
            <ListItemText primary="Dashboard" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, color: '#5A5A7A' }} />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            selected
            sx={{
              borderRadius: 2,
              mb: 0.5,
              '&.Mui-selected': { bgcolor: '#E8E8FF', color: '#5B5BD6', '&:hover': { bgcolor: '#E8E8FF' } },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <PeopleRoundedIcon sx={{ color: '#5B5BD6', fontSize: 20 }} />
            </ListItemIcon>
            <ListItemText primary="Manage Users" primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }} />
          </ListItemButton>
        </ListItem>
      </List>
      <Box sx={{ p: 2, borderTop: '1px solid #E2E2F0', display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ width: 34, height: 34, bgcolor: '#5B5BD6', fontSize: 14, fontWeight: 600 }}>
          {user?.name?.charAt(0) || 'U'}
        </Avatar>
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.name}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#5A5A7A' }}>
            {user?.role?.replace(/_/g, ' ')}
          </Typography>
        </Box>
        <IconButton size="small" onClick={handleLogout}>
          <LogoutRoundedIcon sx={{ fontSize: 18, color: '#5A5A7A' }} />
        </IconButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F2F2F0' }}>
      {isMobile ? (
        <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} PaperProps={{ sx: { width: SIDEBAR_WIDTH } }}>
          {sidebar}
        </Drawer>
      ) : (
        sidebar
      )}

      <Box component="main" sx={{ flex: 1, p: { xs: 2, md: 3 }, overflowY: 'auto' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {isMobile && (
              <IconButton onClick={() => setMobileOpen(true)}>
                <MenuRoundedIcon />
              </IconButton>
            )}
            <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 26 } }}>
              Manage Users
            </Typography>
            <Chip label={`Brand: ${brand}`} size="small" sx={{ bgcolor: '#E8E8FF', color: '#5B5BD6', fontWeight: 600 }} />
          </Box>
          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonAddRoundedIcon />}
            onClick={() => setDialogOpen(true)}
          >
            Add New User
          </Button>
        </Box>

        {/* User Table */}
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: '#5A5A7A', fontSize: 13 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#5A5A7A', fontSize: 13 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#5A5A7A', fontSize: 13 }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#5A5A7A', fontSize: 13 }}>Added On</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#5A5A7A', fontSize: 13 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id} hover>
                    <TableCell sx={{ fontSize: 14, fontWeight: 500 }}>{u.name}</TableCell>
                    <TableCell sx={{ fontSize: 13, fontFamily: '"JetBrains Mono"', color: '#5A5A7A' }}>
                      {u.email}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={u.role.replace(/_/g, ' ')}
                        size="small"
                        sx={{
                          bgcolor: u.role === 'BRAND_ADMIN' ? '#E8E8FF' : '#F2F2F0',
                          color: u.role === 'BRAND_ADMIN' ? '#5B5BD6' : '#5A5A7A',
                          fontWeight: 600,
                          fontSize: 11,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: 13, color: '#5A5A7A' }}>{u.createdAt}</TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleRemove(u.id)}
                        sx={{ color: '#EF4444' }}
                      >
                        <DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {users.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', color: '#5A5A7A', py: 4 }}>
                      No users found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Add User Dialog */}
        <Dialog
          open={dialogOpen}
          onClose={() => { setDialogOpen(false); setErrors({}); }}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>Add New User</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              sx={{ mt: 1, mb: 2 }}
            />
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              sx={{ mb: 2 }}
            />
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E', mb: 1 }}>
              Role
            </Typography>
            <RadioGroup
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            >
              <FormControlLabel value="BRAND_VIEWER" control={<Radio size="small" />} label="Brand Viewer" />
            </RadioGroup>
            <TextField
              fullWidth
              label="Brand"
              value={brand}
              disabled
              sx={{ mt: 2 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => { setDialogOpen(false); setErrors({}); }} sx={{ color: '#5A5A7A' }}>
              Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={handleAddUser}>
              Add User
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}
