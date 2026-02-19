import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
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
  ToggleButton,
  ToggleButtonGroup,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import ChatBubbleRoundedIcon from '@mui/icons-material/ChatBubbleRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import MoodRoundedIcon from '@mui/icons-material/MoodRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import logo from '../assets/images/logo2.png';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { BRANDS, MOCK_REVIEWS } from '../mock/mockData';
import { insightsAPI } from '../services/api';
import KPICard from '../components/KPICard';
import SentimentBadge from '../components/SentimentBadge';

const SIDEBAR_WIDTH = 240;

/* ── Recent Reviews Mock Data ── */
const RECENT_REVIEWS = {
  'SonicWave Audio': {
    'SonicWave Pro X1': [
      { id: 1, email: 't***a@gmail.com', rating: 5, text: 'Battery life is insane. Lasted 3 days of heavy use!', sentiment: 'positive', timeAgo: '1h ago' },
      { id: 2, email: 'm***k@outlook.com', rating: 5, text: 'ANC blocks out airplane noise perfectly. Game changer for travel.', sentiment: 'positive', timeAgo: '3h ago' },
      { id: 3, email: 'j***n@yahoo.com', rating: 4, text: 'Sound quality is excellent but wish the case was a bit smaller.', sentiment: 'positive', timeAgo: '5h ago' },
      { id: 4, email: 'p***i@gmail.com', rating: 5, text: "Most comfortable earbuds I've ever owned. Forget they're even in.", sentiment: 'positive', timeAgo: '8h ago' },
      { id: 5, email: 'r***s@hotmail.com', rating: 4, text: 'Great overall but transparency mode could be clearer.', sentiment: 'neutral', timeAgo: '11h ago' },
    ],
    'SonicWave Sport Pods': [
      { id: 1, email: 'a***z@gmail.com', rating: 5, text: 'Never fall out during runs. Perfect gym companion!', sentiment: 'positive', timeAgo: '2h ago' },
      { id: 2, email: 'k***o@gmail.com', rating: 4, text: 'Bass is punchy for workouts. Sweat resistance works great.', sentiment: 'positive', timeAgo: '6h ago' },
      { id: 3, email: 'l***r@outlook.com', rating: 3, text: 'Good for sports but case feels cheap compared to Pro X1.', sentiment: 'neutral', timeAgo: '9h ago' },
    ],
    'SonicWave Studio Max': [
      { id: 1, email: 'c***e@gmail.com', rating: 5, text: 'Studio-grade sound. Worth every penny for music production.', sentiment: 'positive', timeAgo: '1h ago' },
      { id: 2, email: 'd***l@yahoo.com', rating: 5, text: 'Build feels premium. Padding is perfect for 6+ hour sessions.', sentiment: 'positive', timeAgo: '4h ago' },
    ],
    'SonicWave Lite Buds': [
      { id: 1, email: 'x***w@gmail.com', rating: 4, text: 'Great value for the price. Sound is decent for casual listening.', sentiment: 'positive', timeAgo: '3h ago' },
      { id: 2, email: 'y***m@outlook.com', rating: 3, text: 'Battery life is just okay. Expected a bit more at this price.', sentiment: 'neutral', timeAgo: '7h ago' },
    ],
  },
  'PureGlow Skincare': {
    'PureGlow Hydra Serum': [
      { id: 1, email: 'o***r@gmail.com', rating: 5, text: 'Skin literally glows after 2 weeks. Vitamin C is amazing!', sentiment: 'positive', timeAgo: '1h ago' },
      { id: 2, email: 'y***a@yahoo.com', rating: 5, text: 'Absorbs instantly — no sticky residue. Perfect under makeup.', sentiment: 'positive', timeAgo: '4h ago' },
      { id: 3, email: 'n***e@gmail.com', rating: 4, text: 'Noticed brighter skin tone. Wish the bottle was bigger for the price.', sentiment: 'positive', timeAgo: '8h ago' },
    ],
    'PureGlow Cloud Cream': [
      { id: 1, email: 'i***n@gmail.com', rating: 5, text: 'So lightweight! SPF 30 built in saves a step. Love it.', sentiment: 'positive', timeAgo: '2h ago' },
      { id: 2, email: 't***l@outlook.com', rating: 5, text: 'Non-greasy formula is perfection. Reordering on auto-ship.', sentiment: 'positive', timeAgo: '5h ago' },
      { id: 3, email: 'b***s@gmail.com', rating: 4, text: 'Great daily moisturizer. Packaging is elegant.', sentiment: 'positive', timeAgo: '10h ago' },
      { id: 4, email: 'w***k@yahoo.com', rating: 5, text: 'My dermatologist recommended this and it shows. Skin feels amazing.', sentiment: 'positive', timeAgo: '14h ago' },
    ],
    'PureGlow Glow Mask': [
      { id: 1, email: 'u***s@gmail.com', rating: 4, text: 'Deep cleanse feel — pores look smaller after first use.', sentiment: 'positive', timeAgo: '3h ago' },
      { id: 2, email: 'g***w@yahoo.com', rating: 3, text: 'Works well but takes 20 min to dry. Wish it was faster.', sentiment: 'neutral', timeAgo: '9h ago' },
    ],
    'PureGlow Night Restore': [
      { id: 1, email: 'z***k@gmail.com', rating: 5, text: 'Fine lines visibly reduced after 3 weeks. Worth the premium price!', sentiment: 'positive', timeAgo: '1h ago' },
      { id: 2, email: 'c***o@outlook.com', rating: 5, text: 'Woke up with the softest skin ever. Retinol + peptides are magic.', sentiment: 'positive', timeAgo: '6h ago' },
      { id: 3, email: 'f***v@gmail.com', rating: 4, text: 'Rich texture — a little goes a long way. Very hydrating overnight.', sentiment: 'positive', timeAgo: '12h ago' },
    ],
  },
  'UrbanNest Home': {
    'UrbanNest Aroma Diffuser Pro': [
      { id: 1, email: 'h***r@gmail.com', rating: 5, text: 'App control is amazing! Set my evening lavender routine in 10 seconds.', sentiment: 'positive', timeAgo: '2h ago' },
      { id: 2, email: 'q***a@outlook.com', rating: 4, text: 'Whisper quiet and the LED mood light is a nice bonus.', sentiment: 'positive', timeAgo: '5h ago' },
      { id: 3, email: 'j***p@gmail.com', rating: 3, text: 'Wi-Fi setup was tricky at first but works great once connected.', sentiment: 'neutral', timeAgo: '11h ago' },
    ],
    'UrbanNest Cozy Throw Blanket': [
      { id: 1, email: 'e***z@gmail.com', rating: 5, text: 'Perfect weight for couch naps. Organic cotton feels incredible.', sentiment: 'positive', timeAgo: '1h ago' },
      { id: 2, email: 'd***a@gmail.com', rating: 5, text: 'Bought one, loved it, ordered two more for gifts.', sentiment: 'positive', timeAgo: '4h ago' },
      { id: 3, email: 'l***s@outlook.com', rating: 5, text: 'Machine washable weighted blanket? Game changer. So soft.', sentiment: 'positive', timeAgo: '7h ago' },
      { id: 4, email: 'v***t@yahoo.com', rating: 4, text: 'Gorgeous quality but charcoal color faded slightly after 3 washes.', sentiment: 'neutral', timeAgo: '1d ago' },
    ],
    'UrbanNest Desk Organizer Set': [
      { id: 1, email: 'w***n@yahoo.com', rating: 5, text: 'Modular bamboo pieces fit my desk perfectly. Super clean setup.', sentiment: 'positive', timeAgo: '3h ago' },
      { id: 2, email: 's***m@gmail.com', rating: 4, text: 'Great quality bamboo. Wish there were more slot configurations.', sentiment: 'positive', timeAgo: '8h ago' },
    ],
    'UrbanNest LED Mirror Panel': [
      { id: 1, email: 'p***m@gmail.com', rating: 5, text: 'Wireless charging base is genius. Lighting quality is perfect for makeup.', sentiment: 'positive', timeAgo: '2h ago' },
      { id: 2, email: 'r***a@outlook.com', rating: 5, text: 'Sleek design looks stunning in my bathroom. Easy wall mount.', sentiment: 'positive', timeAgo: '6h ago' },
    ],
  },
};

function Sidebar({ selectedBrand, onBrandChange, mobileOpen, onMobileClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const brandColor = BRANDS[selectedBrand]?.color || '#5B5BD6';

  const content = (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#fff',
        borderRight: '1px solid #E2E2F0',
        flexShrink: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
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
          onClick={() => window.location.href = '/dashboard'}
        />
        <Chip
          label={selectedBrand || 'All Brands'}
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

      {/* Nav */}
      <List sx={{ flex: 1, px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton
            selected
            sx={{
              borderRadius: 2,
              mb: 0.5,
              '&.Mui-selected': {
                bgcolor: '#E8E8FF',
                color: '#5B5BD6',
                '&:hover': { bgcolor: '#E8E8FF' },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <DashboardRoundedIcon sx={{ color: '#5B5BD6', fontSize: 20 }} />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
            />
          </ListItemButton>
        </ListItem>
        {user?.role === 'BRAND_ADMIN' && (
          <ListItem disablePadding>
            <ListItemButton
              component={RouterLink}
              to="/manage-users"
              sx={{ borderRadius: 2, mb: 0.5 }}
              onClick={onMobileClose}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <PeopleRoundedIcon sx={{ fontSize: 20, color: '#5A5A7A' }} />
              </ListItemIcon>
              <ListItemText
                primary="Manage Users"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 500, color: '#5A5A7A' }}
              />
            </ListItemButton>
          </ListItem>
        )}

        {/* SUPER_ADMIN Brand Switcher */}
        {user?.role === 'SUPER_ADMIN' && (
          <Box sx={{ px: 1.5, mt: 2 }}>
            <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#5A5A7A', mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Switch Brand
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={selectedBrand}
                onChange={(e) => onBrandChange(e.target.value)}
                sx={{ fontSize: 13, borderRadius: 2 }}
              >
                {Object.keys(BRANDS).map((b) => (
                  <MenuItem key={b} value={b} sx={{ fontSize: 13 }}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        )}
      </List>

      {/* User + Logout */}
      <Box
        sx={{
          p: 2,
          borderTop: '1px solid #E2E2F0',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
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

  if (isMobile) {
    return (
      <Drawer
        open={mobileOpen}
        onClose={onMobileClose}
        PaperProps={{ sx: { width: SIDEBAR_WIDTH } }}
      >
        {content}
      </Drawer>
    );
  }

  return content;
}

export default function Dashboard() {
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultBrand = user?.brand || 'SonicWave Audio';
  const [selectedBrand, setSelectedBrand] = useState(defaultBrand);
  const products = BRANDS[selectedBrand]?.products || [];
  const [selectedProduct, setSelectedProduct] = useState(products[0] || '');
  const [apiData, setApiData] = useState(null);
  const [apiReviews, setApiReviews] = useState(null);

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    const prods = BRANDS[brand]?.products || [];
    setSelectedProduct(prods[0] || '');
  };

  // Fetch insights from real API, fallback to mock
  useEffect(() => {
    let cancelled = false;
    async function fetchInsights() {
      try {
        const res = await insightsAPI.getInsights(selectedBrand);
        if (!cancelled && res.data) {
          setApiData(res.data);
        }
      } catch {
        // API unavailable — will use mock data
        setApiData(null);
      }
    }
    fetchInsights();
    return () => { cancelled = true; };
  }, [selectedBrand]);

  // Fetch reviews from real API, fallback to mock
  useEffect(() => {
    let cancelled = false;
    async function fetchReviews() {
      try {
        const res = await insightsAPI.getReviews(selectedBrand, selectedProduct);
        if (!cancelled && res.data) {
          setApiReviews(res.data);
        }
      } catch {
        setApiReviews(null);
      }
    }
    if (selectedProduct) fetchReviews();
    return () => { cancelled = true; };
  }, [selectedBrand, selectedProduct]);

  const data = useMemo(() => {
    // Use API data if available, otherwise fall back to mock
    if (apiData?.reviews?.[selectedProduct]) {
      return apiData.reviews[selectedProduct];
    }
    return MOCK_REVIEWS[selectedBrand]?.[selectedProduct] || {};
  }, [apiData, selectedBrand, selectedProduct]);

  const sentimentColor = (score) => {
    if (score > 85) return '#22C55E';
    if (score >= 70) return '#F59E0B';
    return '#EF4444';
  };

  const maxThemeCount = Math.max(...(data.topThemes?.map((t) => t.count) || [1]));

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', bgcolor: '#F2F2F0' }}>
      <Sidebar
        selectedBrand={selectedBrand}
        onBrandChange={handleBrandChange}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          p: { xs: 2, md: 3 },
          overflowY: 'auto',
          height: '100vh',
          maxWidth: '100%',
        }}
      >
        {/* Top Bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {isMobile && (
              <IconButton onClick={() => setMobileOpen(true)}>
                <MenuRoundedIcon />
              </IconButton>
            )}
            <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 26 } }}>
              Dashboard
            </Typography>
            <Chip
              label={selectedBrand}
              sx={{
                bgcolor: `${BRANDS[selectedBrand]?.color || '#5B5BD6'}18`,
                color: BRANDS[selectedBrand]?.color || '#5B5BD6',
                fontWeight: 600,
                fontSize: 13,
              }}
            />
          </Box>

          {/* Product Selector */}
          <ToggleButtonGroup
            value={selectedProduct}
            exclusive
            onChange={(e, v) => v && setSelectedProduct(v)}
            size="small"
            sx={{
              '& .MuiToggleButton-root': {
                borderRadius: '8px !important',
                border: '1px solid #E2E2F0 !important',
                px: 2,
                py: 0.8,
                fontSize: 13,
                fontWeight: 500,
                textTransform: 'none',
                color: '#5A5A7A',
                '&.Mui-selected': {
                  bgcolor: '#5B5BD6',
                  color: '#fff',
                  '&:hover': { bgcolor: '#4848B8' },
                },
              },
            }}
          >
            {products.map((p) => (
              <ToggleButton key={p} value={p}>
                {p}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        {/* KPI Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: 2,
            mb: 3,
          }}
        >
          <KPICard
            title="Total Reviews"
            value={data.totalReviews?.toLocaleString() || '—'}
            subtitle="+17 this week"
            icon={<ChatBubbleRoundedIcon />}
            color="#5B5BD6"
          />
          <KPICard
            title="Avg Rating"
            value={`${data.avgRating || '—'}★`}
            subtitle={`Based on ${data.totalReviews?.toLocaleString() || 0} reviews`}
            icon={<StarRoundedIcon />}
            color="#FBBF24"
          />
          <KPICard
            title="Sentiment Score"
            value={`${data.sentimentScore || 0}%`}
            subtitle={
              data.sentimentScore > 85
                ? 'Excellent'
                : data.sentimentScore >= 70
                ? 'Good'
                : 'Needs Attention'
            }
            icon={<MoodRoundedIcon />}
            color={sentimentColor(data.sentimentScore)}
          />
          <KPICard
            title="Link Usage"
            value={`${data.linkUsageRate?.used || 0}% Used`}
            subtitle={`${data.linkUsageRate?.expired || 0}% Expired`}
            icon={<LinkRoundedIcon />}
            color="#5B5BD6"
          />
        </Box>

        {/* Charts Row 1 */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2,
            mb: 3,
          }}
        >
          {/* Sentiment Trend */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontSize: 16, mb: 2 }}>
                Sentiment Trend
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={data.sentimentTrend || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E2F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A5A7A' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#5A5A7A' }} domain={[0, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="positive" stackId="1" stroke="#22C55E" fill="#22C55E" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="neutral" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="negative" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Review Volume */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontSize: 16, mb: 2 }}>
                Review Volume
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={data.reviewVolume || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E2F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A5A7A' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#5A5A7A' }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#5B5BD6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        {/* Charts Row 2 */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2,
            mb: 3,
          }}
        >
          {/* Top Themes */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontSize: 16, mb: 2 }}>
                Top Themes
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {(data.topThemes || []).map((t) => {
                  const barColor =
                    t.sentiment === 'positive'
                      ? '#22C55E'
                      : t.sentiment === 'negative'
                      ? '#EF4444'
                      : '#F59E0B';
                  return (
                    <Box
                      key={t.theme}
                      sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                    >
                      <SentimentBadge sentiment={t.sentiment} size="sm" />
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: '#1A1A2E',
                          minWidth: 130,
                        }}
                      >
                        {t.theme}
                      </Typography>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={(t.count / maxThemeCount) * 100}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: '#F2F2F0',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: barColor,
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: '#5A5A7A',
                          minWidth: 30,
                          textAlign: 'right',
                        }}
                      >
                        {t.count}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>

          {/* Authentic vs Expired Donut */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontSize: 16, mb: 2 }}>
                Authentic vs Expired
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Authentic', value: data.linkUsageRate?.used || 0 },
                      { name: 'Expired', value: data.linkUsageRate?.expired || 0 },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    <Cell fill="#5B5BD6" />
                    <Cell fill="#FCA5A5" />
                  </Pie>
                  <Tooltip formatter={(val) => `${val}%`} />
                  <Legend
                    verticalAlign="bottom"
                    formatter={(value) => (
                      <span style={{ color: '#5A5A7A', fontSize: 13 }}>{value}</span>
                    )}
                  />
                  {/* Center label via text */}
                  <text
                    x="50%"
                    y="48%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      fontFamily: '"Sora", sans-serif',
                      fill: '#1A1A2E',
                    }}
                  >
                    {data.linkUsageRate?.used || 0}%
                  </text>
                  <text
                    x="50%"
                    y="58%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ fontSize: 11, fill: '#5A5A7A' }}
                  >
                    Authentic
                  </text>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        {/* ===== RECENT REVIEW HIGHLIGHTS ===== */}
        <Box sx={{ mt: 3 }}>
          <Card sx={{ borderRadius: 3, border: '1px solid #E2E2F0', boxShadow: '0 4px 12px rgba(91,91,214,0.06)' }}>
            <CardContent sx={{ p: 3 }}>
              {/* Section header */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 17, color: '#1A1A2E' }}>
                    Recent Review Highlights
                  </Typography>
                  <Typography sx={{ fontSize: 12.5, color: '#9CA3AF', mt: 0.5 }}>
                    Latest verified feedback for {selectedProduct}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 2, px: 1.5, py: 0.75 }}>
                  <Box sx={{
                    width: 7, height: 7, borderRadius: '50%', bgcolor: '#22C55E',
                    animation: 'livePulse 2s infinite',
                    '@keyframes livePulse': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                      '50%': { opacity: 0.5, transform: 'scale(1.3)' },
                    },
                  }} />
                  <Typography sx={{ fontSize: 11.5, fontWeight: 600, color: '#16A34A' }}>Live</Typography>
                </Box>
              </Box>

              {/* Review rows */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {(RECENT_REVIEWS[selectedBrand]?.[selectedProduct] ?? []).map((review, i, arr) => (
                  <Box
                    key={review.id}
                    sx={{
                      display: 'flex', gap: 2, py: 2,
                      borderBottom: i < arr.length - 1 ? '1px solid #F3F4F6' : 'none',
                      alignItems: 'flex-start', transition: 'background 0.2s',
                      borderRadius: 2, px: 1,
                      '&:hover': { bgcolor: '#FAFAFE' },
                    }}
                  >
                    {/* Avatar circle */}
                    <Box sx={{
                      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                      background: review.sentiment === 'positive'
                        ? 'linear-gradient(135deg, #DCFCE7, #BBF7D0)'
                        : review.sentiment === 'negative'
                          ? 'linear-gradient(135deg, #FEE2E2, #FECACA)'
                          : 'linear-gradient(135deg, #FEF9C3, #FDE68A)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Typography sx={{
                        fontSize: 14,
                        color: review.sentiment === 'positive' ? '#166534'
                          : review.sentiment === 'negative' ? '#991B1B' : '#854D0E',
                        fontWeight: 700,
                      }}>
                        {review.email[0].toUpperCase()}
                      </Typography>
                    </Box>

                    {/* Content */}
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5, flexWrap: 'wrap', gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#374151', fontFamily: '"JetBrains Mono", monospace' }}>
                            {review.email}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.25 }}>
                            {[1,2,3,4,5].map(s => (
                              <Box key={s} component="span" sx={{ fontSize: 11, color: s <= review.rating ? '#FBBF24' : '#E5E7EB' }}>★</Box>
                            ))}
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                          <Box sx={{
                            px: 1.25, py: 0.3, borderRadius: 10,
                            bgcolor: review.sentiment === 'positive' ? '#DCFCE7'
                              : review.sentiment === 'negative' ? '#FEE2E2' : '#FEF9C3',
                          }}>
                            <Typography sx={{
                              fontSize: 10.5, fontWeight: 600,
                              color: review.sentiment === 'positive' ? '#166534'
                                : review.sentiment === 'negative' ? '#991B1B' : '#854D0E',
                              textTransform: 'capitalize',
                            }}>
                              {review.sentiment === 'positive' ? '● Positive'
                                : review.sentiment === 'negative' ? '● Negative' : '● Neutral'}
                            </Typography>
                          </Box>
                          <Typography sx={{ fontSize: 11.5, color: '#9CA3AF', whiteSpace: 'nowrap' }}>
                            {review.timeAgo}
                          </Typography>
                        </Box>
                      </Box>
                      <Typography sx={{ fontSize: 13.5, color: '#4B5563', lineHeight: 1.65 }}>
                        “{review.text}”
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Footer link */}
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography sx={{
                  fontSize: 13, color: '#5B5BD6', fontWeight: 600, cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' },
                }}>
                  View all reviews →
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
