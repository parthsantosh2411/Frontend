import React, { useRef, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box, Typography, Button, Container, Grid, TextField,
  Dialog, DialogContent, CircularProgress,
  Select, MenuItem, InputLabel, FormControl,
} from '@mui/material';
import TimerIcon from '@mui/icons-material/Timer';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import InsightsIcon from '@mui/icons-material/Insights';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LockIcon from '@mui/icons-material/Lock';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Navbar from '../components/Navbar';
import { useReveal } from '../hooks/useReveal';
import logo from '../assets/images/logo2.png';

/* ── Data ── */
const features = [
  {
    icon: <TimerIcon sx={{ fontSize: 28, color: '#5B5BD6' }} />,
    title: '72-Hour Secure Links',
    description: 'Each review link is unique, time-bound, and tied to a real order. Zero duplicate submissions.',
    tag: 'Anti-Fraud',
    tagColor: '#5B5BD6',
    bgAccent: 'linear-gradient(135deg, #EEEEFF 0%, #E4E4FF 100%)',
    stat: '72hrs',
    statLabel: 'Link validity window',
  },
  {
    icon: <VerifiedUserIcon sx={{ fontSize: 28, color: '#059669' }} />,
    title: '100% Verified Reviews',
    description: 'Only customers who actually purchased can leave reviews. No bots. No incentivized fraud.',
    tag: 'Verified Only',
    tagColor: '#059669',
    bgAccent: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    stat: '0 Fake',
    statLabel: 'Reviews possible',
  },
  {
    icon: <InsightsIcon sx={{ fontSize: 28, color: '#D97706' }} />,
    title: 'Brand-Level Analytics',
    description: 'Track sentiment, themes, and review volume per product. Segmented by brand. Completely isolated.',
    tag: 'Deep Insights',
    tagColor: '#D97706',
    bgAccent: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
    stat: '4+',
    statLabel: 'Analytics dimensions',
  },
];

const stats = [
  { value: 50, suffix: 'K+', prefix: '', label: 'Reviews Collected' },
  { value: 98, suffix: '%', prefix: '', label: 'Delivery Rate' },
  { value: 3, suffix: '', prefix: '', label: 'Active Brands' },
  { value: 2, suffix: 'hr', prefix: '<', label: 'Avg Response Time' },
];

const steps = [
  { title: 'Order Placed', description: 'Customer completes a purchase on your store.' },
  { title: 'Secure Link Sent', description: 'A unique, time-bound review link is sent via email.' },
  { title: 'Customer Reviews', description: 'They share genuine feedback through a simple form.' },
  { title: 'You Get Insights', description: 'Sentiment analysis and themes appear on your dashboard.' },
];

/* ── HeroDashboardVisual (inline component) ── */
function HeroDashboardVisual() {
  return (
    <Box sx={{ position: 'relative', width: '100%', maxWidth: 460, animation: 'fadeSlideUp 0.8s ease 0.4s both' }}>
      {/* Main dashboard card */}
      <Box sx={{
        bgcolor: 'white', borderRadius: 4,
        border: '1px solid rgba(226,226,240,0.9)',
        boxShadow: '0 24px 80px rgba(91,91,214,0.18)',
        overflow: 'hidden',
        animation: 'float 5s ease-in-out infinite',
      }}>
        {/* Card header bar */}
        <Box sx={{
          px: 3, py: 2,
          background: 'linear-gradient(135deg, #5B5BD6 0%, #7C7CE8 100%)',
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}>
          {['#FF6B6B', '#FFD93D', '#6BCB77'].map((c) => (
            <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c, opacity: 0.9 }} />
          ))}
          <Typography sx={{ ml: 1, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
            ReviewPulse — SonicWave Audio
          </Typography>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Mini KPI row */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2.5 }}>
            {[
              { label: 'Total Reviews', value: '1,284', trend: '+12%' },
              { label: 'Avg Rating', value: '4.7★', trend: '+0.2' },
              { label: 'Sentiment', value: '89%', trend: '+4%' },
              { label: 'Link Usage', value: '76%', trend: '+8%' },
            ].map((kpi, i) => (
              <Box key={i} sx={{ bgcolor: '#F9F9FF', borderRadius: 2.5, p: 1.5, border: '1px solid #EEEEFF' }}>
                <Typography sx={{ fontSize: 10, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4, mb: 0.5 }}>
                  {kpi.label}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A2E' }}>
                    {kpi.value}
                  </Typography>
                  <Box sx={{ bgcolor: '#DCFCE7', borderRadius: 1, px: 0.75, py: 0.25 }}>
                    <Typography sx={{ fontSize: 10, fontWeight: 600, color: '#16A34A' }}>{kpi.trend} ↑</Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          {/* Mini chart bars */}
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', mb: 1, textTransform: 'uppercase', letterSpacing: 0.4 }}>
              Sentiment Trend
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'flex-end', height: 48 }}>
              {[62, 71, 58, 84, 76, 90, 88].map((h, i) => (
                <Box key={i} sx={{
                  flex: 1, borderRadius: 1,
                  background: 'linear-gradient(180deg, #7C7CE8, #5B5BD6)',
                  height: `${h}%`,
                  animation: `barGrow 0.8s ease ${i * 0.1}s both`,
                  '@keyframes barGrow': { from: { height: 0 }, to: { height: `${h}%` } },
                }} />
              ))}
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
              {['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'].map((m) => (
                <Typography key={m} sx={{ fontSize: 9, color: '#D1D5DB' }}>{m}</Typography>
              ))}
            </Box>
          </Box>

          {/* Recent review chip */}
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 1.5,
            bgcolor: '#F5FFF9', border: '1px solid #BBF7D0',
            borderRadius: 2.5, p: 1.5,
          }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22C55E', flexShrink: 0 }} />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#166534' }}>New review — Product A1</Typography>
              <Typography sx={{ fontSize: 10, color: '#4ADE80', mt: 0.25 }}>★★★★★  &quot;Absolutely love it!&quot;</Typography>
            </Box>
            <Typography sx={{ fontSize: 10, color: '#9CA3AF', flexShrink: 0 }}>2m ago</Typography>
          </Box>
        </Box>
      </Box>

      {/* Floating badge — top right */}
      <Box sx={{
        position: 'absolute', top: -16, right: -16,
        bgcolor: 'white', borderRadius: 3,
        boxShadow: '0 8px 32px rgba(91,91,214,0.20)',
        border: '1px solid #E8E8FF',
        px: 2, py: 1.5,
        animation: 'float 4s ease-in-out 1s infinite',
      }}>
        <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#5A5A7A' }}>Review verified ✅</Typography>
        <Typography sx={{ fontSize: 10, color: '#9CA3AF' }}>Order #ORD-2024-0912</Typography>
      </Box>

      {/* Floating badge — bottom left */}
      <Box sx={{
        position: 'absolute', bottom: -20, left: -20,
        bgcolor: 'white', borderRadius: 3,
        boxShadow: '0 8px 32px rgba(91,91,214,0.20)',
        border: '1px solid #E8E8FF',
        px: 2, py: 1.5,
        animation: 'float 4s ease-in-out 2s infinite',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22C55E', animation: 'pulse 2s infinite' }} />
          <Typography sx={{ fontSize: 11, fontWeight: 600, color: '#166534' }}>89% Positive Sentiment</Typography>
        </Box>
      </Box>
    </Box>
  );
}

/* ══════════════════════════════════════════════════════════ */

export default function Home() {
  useReveal();

  /* ── Demo modal state ── */
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '', email: '', company: '', brandSize: '', message: '',
  });

  /* ── Counter animation refs ── */
  const statsRef = useRef(null);
  const counterRefs = useRef([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          stats.forEach((stat, i) => {
            const ref = counterRefs.current[i];
            if (!ref) return;
            const duration = 1500;
            const start = performance.now();
            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * stat.value);
              ref.textContent = (stat.prefix || '') + current + stat.suffix;
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `
          radial-gradient(ellipse 80% 60% at 20% -10%, rgba(91,91,214,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 85% 20%, rgba(124,124,232,0.08) 0%, transparent 55%),
          radial-gradient(ellipse 50% 40% at 10% 80%, rgba(91,91,214,0.06) 0%, transparent 50%),
          radial-gradient(ellipse 70% 60% at 90% 90%, rgba(165,180,252,0.07) 0%, transparent 55%),
          #F8F8FC
        `,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Ambient glow orbs ── */}
      <Box sx={{ position: 'absolute', top: -120, left: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(91,91,214,0.10) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <Box sx={{ position: 'absolute', top: 80, right: -160, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,124,232,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <Box sx={{ position: 'absolute', top: '45%', left: -200, width: 600, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(91,91,214,0.05) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0 }} />

      <Navbar />

      {/* ═══════════ HERO SECTION ═══════════ */}
      <Box component="section" sx={{ pt: { xs: 12, md: 20 }, pb: { xs: 10, md: 16 }, position: 'relative', zIndex: 1 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* LEFT: Text content */}
            <Grid item xs={12} md={6}>
              {/* Tag pill */}
              <Box
                sx={{
                  display: 'inline-flex', alignItems: 'center', gap: 1,
                  bgcolor: '#E8E8FF', borderRadius: 10, px: 2, py: 0.75, mb: 3,
                  border: '1px solid rgba(91,91,214,0.2)',
                  animation: 'fadeSlideUp 0.6s ease 0.1s both',
                }}
              >
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#5B5BD6', animation: 'pulse 2s infinite' }} />
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: '#5B5BD6' }}>
                  Trusted by B2C Brands
                </Typography>
              </Box>

              {/* H1 */}
              <Typography
                variant="h1"
                sx={{
                  fontFamily: '"Sora", sans-serif', fontWeight: 800,
                  fontSize: { xs: 36, md: 52, lg: 60 }, lineHeight: 1.12,
                  color: '#1A1A2E', mb: 3,
                  animation: 'fadeSlideUp 0.6s ease 0.25s both',
                }}
              >
                Collect Verified Reviews.{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #5B5BD6, #7C7CE8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Unlock Real Insights.
                </Box>
              </Typography>

              {/* Subtitle */}
              <Typography
                sx={{
                  fontSize: { xs: 16, md: 18 }, color: '#5A5A7A', lineHeight: 1.8,
                  mb: 5, maxWidth: 480,
                  animation: 'fadeSlideUp 0.6s ease 0.4s both',
                }}
              >
                ReviewPulse sends <strong style={{ color: '#1A1A2E' }}>secure 72-hour review links</strong> to your verified customers. No fake reviews. No guesswork. Just authentic feedback that drives growth.
              </Typography>

              {/* CTA buttons */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', animation: 'fadeSlideUp 0.6s ease 0.55s both' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => setDemoOpen(true)}
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    py: 1.6, px: 3.5, fontSize: 15, fontWeight: 600, borderRadius: 3,
                    background: 'linear-gradient(135deg, #5B5BD6 0%, #7C7CE8 100%)',
                    boxShadow: '0 8px 28px rgba(91,91,214,0.35)',
                    '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 36px rgba(91,91,214,0.45)' },
                    transition: 'all 0.25s ease',
                  }}
                >
                  Request a Demo
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={RouterLink}
                  to="/login"
                  sx={{
                    py: 1.6, px: 3.5, fontSize: 15, fontWeight: 600, borderRadius: 3,
                    borderColor: '#D4D4F8', color: '#5B5BD6',
                    '&:hover': { bgcolor: '#F5F5FF', borderColor: '#5B5BD6' },
                  }}
                >
                  Sign In →
                </Button>
              </Box>

              {/* Trust badges */}
              <Box sx={{ display: 'flex', gap: 3, mt: 4, flexWrap: 'wrap', animation: 'fadeSlideUp 0.6s ease 0.7s both' }}>
                {[
                  { icon: <LockIcon sx={{ fontSize: 14 }} />, text: 'No fake reviews' },
                  { icon: <VerifiedIcon sx={{ fontSize: 14 }} />, text: 'Order-verified only' },
                  { icon: <SpeedIcon sx={{ fontSize: 14 }} />, text: '72-hr secure links' },
                ].map((badge, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Box sx={{ color: '#5B5BD6' }}>{badge.icon}</Box>
                    <Typography sx={{ fontSize: 12.5, color: '#5A5A7A', fontWeight: 500 }}>{badge.text}</Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* RIGHT: Visual illustration */}
            <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <HeroDashboardVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ═══════════ FEATURES SECTION ═══════════ */}
      <Box component="section" sx={{ py: { xs: 8, md: 14 }, position: 'relative', zIndex: 1 }}>
        <Container maxWidth="lg">
          {/* Section label pill */}
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Box sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1,
              bgcolor: 'rgba(91,91,214,0.08)', border: '1px solid rgba(91,91,214,0.2)',
              borderRadius: 10, px: 2.5, py: 0.75,
            }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#5B5BD6' }} />
              <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#5B5BD6', letterSpacing: 0.5 }}>
                PLATFORM FEATURES
              </Typography>
            </Box>
          </Box>

          {/* Heading */}
          <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 700, fontSize: { xs: 28, md: 40 }, color: '#1A1A2E', mb: 2 }}>
            Why ReviewPulse?
          </Typography>
          <Typography sx={{ textAlign: 'center', color: '#5A5A7A', fontSize: 17, maxWidth: 520, mx: 'auto', lineHeight: 1.7, mb: 8 }}>
            Built for B2C brands that care about <strong style={{ color: '#1A1A2E' }}>authentic</strong> customer feedback.
          </Typography>

          {/* 3-COLUMN GRID */}
          <Grid container spacing={3} alignItems="stretch">
            {features.map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Box
                  className={`reveal reveal-delay-${i + 1}`}
                  sx={{
                    height: '100%', bgcolor: 'white', borderRadius: 4,
                    border: '1px solid rgba(226,226,240,0.8)', overflow: 'hidden',
                    boxShadow: '0 4px 24px rgba(91,91,214,0.06)',
                    transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease',
                    cursor: 'default',
                    '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 16px 48px rgba(91,91,214,0.16)' },
                    '&:hover .card-icon-box': { transform: 'scale(1.1) rotate(6deg)' },
                    '&:hover .card-stat': { color: feature.tagColor },
                  }}
                >
                  {/* Gradient accent top strip */}
                  <Box sx={{ height: 4, background: feature.bgAccent }} />

                  <Box sx={{ p: 3.5 }}>
                    {/* Icon + Tag row */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                      <Box
                        className="card-icon-box"
                        sx={{
                          width: 56, height: 56, borderRadius: 3,
                          background: feature.bgAccent,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'transform 0.3s ease',
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Box sx={{ bgcolor: `${feature.tagColor}15`, border: `1px solid ${feature.tagColor}30`, borderRadius: 10, px: 1.5, py: 0.5 }}>
                        <Typography sx={{ fontSize: 11, fontWeight: 600, color: feature.tagColor }}>{feature.tag}</Typography>
                      </Box>
                    </Box>

                    {/* Title */}
                    <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 19, color: '#1A1A2E', mb: 1.5 }}>
                      {feature.title}
                    </Typography>

                    {/* Description */}
                    <Typography sx={{ color: '#5A5A7A', fontSize: 14.5, lineHeight: 1.75, mb: 3 }}>
                      {feature.description}
                    </Typography>

                    {/* Stat chip at bottom */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pt: 2.5, borderTop: '1px solid #F0F0F8' }}>
                      <Typography className="card-stat" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: 22, color: '#1A1A2E', transition: 'color 0.3s ease' }}>
                        {feature.stat}
                      </Typography>
                      <Typography sx={{ fontSize: 12.5, color: '#9CA3AF', fontWeight: 500 }}>
                        {feature.statLabel}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ═══════════ STATS BAR ═══════════ */}
      <Box ref={statsRef} component="section" sx={{ bgcolor: '#5B5BD6', py: { xs: 6, md: 9 }, position: 'relative', zIndex: 1 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 5, md: 12 }, flexWrap: 'wrap' }}>
            {stats.map((stat, i) => (
              <Box key={i} sx={{ textAlign: 'center' }}>
                <Typography
                  ref={(el) => (counterRefs.current[i] = el)}
                  sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: { xs: 36, md: 52 }, color: 'white', lineHeight: 1 }}
                >
                  {stat.prefix}0{stat.suffix}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: 12, mt: 1, fontWeight: 500, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 14 },
          bgcolor: 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(8px)',
          borderTop: '1px solid rgba(255,255,255,0.8)',
          borderBottom: '1px solid rgba(255,255,255,0.8)',
          position: 'relative', zIndex: 1,
        }}
      >
        <Container maxWidth="lg">
          {/* Centered heading */}
          <Box sx={{ textAlign: 'center', mb: 10 }} className="reveal">
            <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: 28, md: 36 }, color: '#1A1A2E' }}>
              How It Works
            </Typography>
            <Typography sx={{ mt: 2, color: '#5A5A7A', fontSize: 17, maxWidth: 440, mx: 'auto' }}>
              From order to insight in four simple steps.
            </Typography>
          </Box>

          {/* Steps row with connecting line */}
          <Box sx={{ position: 'relative' }}>
            {/* Dashed connector line — desktop only */}
            <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: '28px', left: '12.5%', right: '12.5%', borderTop: '2px dashed rgba(91,91,214,0.25)', zIndex: 0 }} />

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'center', gap: { xs: 5, md: 0 }, alignItems: { xs: 'center', md: 'flex-start' } }}>
              {steps.map((step, i) => (
                <Box key={i} className={`reveal reveal-delay-${i + 1}`} sx={{ flex: { md: 1 }, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 1, px: { md: 2 } }}>
                  {/* Number circle */}
                  <Box
                    className="step-number"
                    sx={{
                      width: 56, height: 56, borderRadius: '50%', bgcolor: 'white',
                      border: '2px solid #5B5BD6',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 20, color: '#5B5BD6',
                      boxShadow: '0 0 0 8px rgba(91,91,214,0.08)', cursor: 'default', mb: 2.5,
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 600, fontSize: 15, color: '#1A1A2E', mb: 1 }}>
                    {step.title}
                  </Typography>
                  <Typography sx={{ color: '#5A5A7A', fontSize: 13.5, lineHeight: 1.6, maxWidth: 160 }}>
                    {step.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ═══════════ DARK FOOTER ═══════════ */}
      <Box component="footer" sx={{ bgcolor: '#1A1A2E', py: { xs: 6, md: 8 }, mt: 8, position: 'relative', zIndex: 1 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'center' }, gap: 4 }}>
            {/* Left: Logo + tagline */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, gap: 1.5 }}>
              <Box
                component="img"
                src={logo}
                alt="ReviewPulse"
                sx={{
                  height: 56,
                  width: 'auto',
                  filter: 'brightness(1.1)',
                }}
              />
              <Typography sx={{
                color: 'rgba(255,255,255,0.55)',
                fontSize: 13,
                textAlign: { xs: 'center', md: 'left' },
                maxWidth: 240,
                lineHeight: 1.5,
              }}>
                Empowering B2C brands with verified, authentic customer feedback.
              </Typography>
            </Box>
            {/* Right: Copyright */}
            <Box sx={{ textAlign: { md: 'right' } }}>
              <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>
                © 2026 ReviewPulse. All rights reserved.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ═══════════ DEMO REQUEST MODAL ═══════════ */}
      <Dialog
        open={demoOpen}
        onClose={() => { setDemoOpen(false); setDemoSubmitted(false); }}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden', background: 'white' } }}
      >
        {/* Left accent strip */}
        <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: 'linear-gradient(180deg, #5B5BD6 0%, #7C7CE8 50%, #A5B4FC 100%)' }} />

        <DialogContent sx={{ p: { xs: 4, md: 5 }, pl: { xs: 5, md: 6 } }}>

          {/* ── NOT-SUBMITTED STATE ── */}
          {!demoSubmitted && (
            <>
              {/* Header */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: '#E8E8FF', borderRadius: 10, px: 2, py: 0.5, mb: 2 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#5B5BD6' }} />
                  <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#5B5BD6', fontFamily: '"DM Sans", sans-serif' }}>
                    ReviewPulse Demo
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: '#1A1A2E', fontSize: { xs: 22, md: 26 } }}>
                  See ReviewPulse in action
                </Typography>
                <Typography sx={{ mt: 1, color: '#5A5A7A', fontSize: 14.5, lineHeight: 1.6 }}>
                  Fill in your details and our team will reach out within 24 hours to schedule a personalized walkthrough.
                </Typography>
              </Box>

              {/* Form */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {/* Row: Name + Company */}
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <TextField
                    label="Full Name *"
                    value={demoForm.name}
                    onChange={(e) => setDemoForm((p) => ({ ...p, name: e.target.value }))}
                    size="small" fullWidth
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontFamily: '"DM Sans", sans-serif' } }}
                  />
                  <TextField
                    label="Company / Brand *"
                    value={demoForm.company}
                    onChange={(e) => setDemoForm((p) => ({ ...p, company: e.target.value }))}
                    size="small" fullWidth
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontFamily: '"DM Sans", sans-serif' } }}
                  />
                </Box>

                <TextField
                  label="Work Email *"
                  type="email"
                  value={demoForm.email}
                  onChange={(e) => setDemoForm((p) => ({ ...p, email: e.target.value }))}
                  size="small" fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
                />

                <FormControl fullWidth size="small">
                  <InputLabel id="order-volume-label" sx={{ fontFamily: '"DM Sans", sans-serif' }}>
                    Monthly Order Volume
                  </InputLabel>
                  <Select
                    labelId="order-volume-label"
                    label="Monthly Order Volume"
                    value={demoForm.brandSize}
                    onChange={(e) => setDemoForm((p) => ({ ...p, brandSize: e.target.value }))}
                    sx={{
                      borderRadius: 2.5,
                      fontFamily: '"DM Sans", sans-serif',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: '#E2E2F0' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#5B5BD6' },
                    }}
                  >
                    <MenuItem value="under-500">Under 500 orders/month</MenuItem>
                    <MenuItem value="500-2000">500 – 2,000 orders/month</MenuItem>
                    <MenuItem value="2000-10000">2,000 – 10,000 orders/month</MenuItem>
                    <MenuItem value="10000+">10,000+ orders/month</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="What are you hoping to solve? (optional)"
                  value={demoForm.message}
                  onChange={(e) => setDemoForm((p) => ({ ...p, message: e.target.value }))}
                  multiline rows={3} fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
                  inputProps={{ maxLength: 300 }}
                />

                {/* Submit */}
                <Button
                  variant="contained" fullWidth
                  disabled={!demoForm.name || !demoForm.email || !demoForm.company || demoLoading}
                  onClick={async () => {
                    setDemoLoading(true);
                    await new Promise((r) => setTimeout(r, 1400));
                    setDemoLoading(false);
                    setDemoSubmitted(true);
                  }}
                  sx={{
                    mt: 1, py: 1.5, fontSize: 15, fontWeight: 600,
                    fontFamily: '"DM Sans", sans-serif', borderRadius: 3,
                    background: 'linear-gradient(135deg, #5B5BD6 0%, #7C7CE8 100%)',
                    boxShadow: '0 6px 20px rgba(91,91,214,0.35)',
                    '&:hover': { background: 'linear-gradient(135deg, #4848B8 0%, #5B5BD6 100%)' },
                  }}
                >
                  {demoLoading ? <CircularProgress size={22} sx={{ color: 'white' }} /> : 'Request My Demo →'}
                </Button>

                <Typography sx={{ textAlign: 'center', fontSize: 11.5, color: '#9CA3AF', mt: -0.5 }}>
                  🔒 Your information is never shared. We'll only use it to schedule your demo.
                </Typography>
              </Box>

              {/* What to expect */}
              <Box sx={{ mt: 4, p: 2.5, borderRadius: 3, background: 'linear-gradient(135deg, #F5F5FF 0%, #EDEDFF 100%)', border: '1px solid #E2E2F0' }}>
                <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#5B5BD6', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  What happens next
                </Typography>
                {[
                  { step: '01', text: 'Our team reviews your submission within 24 hours' },
                  { step: '02', text: 'We schedule a 30-min personalized walkthrough' },
                  { step: '03', text: "You see ReviewPulse running on your brand's data" },
                ].map((item) => (
                  <Box key={item.step} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
                    <Box sx={{ minWidth: 24, height: 24, borderRadius: '50%', bgcolor: '#5B5BD6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Typography sx={{ fontSize: 10, fontWeight: 700, color: 'white' }}>{item.step}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: 13, color: '#4A4A6A', lineHeight: 1.5 }}>{item.text}</Typography>
                  </Box>
                ))}
              </Box>
            </>
          )}

          {/* ── SUBMITTED STATE ── */}
          {demoSubmitted && (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Box sx={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(135deg, #5B5BD6, #7C7CE8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                mx: 'auto', mb: 3,
                boxShadow: '0 8px 32px rgba(91,91,214,0.35)',
                animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
                '@keyframes popIn': { from: { transform: 'scale(0)', opacity: 0 }, to: { transform: 'scale(1)', opacity: 1 } },
              }}>
                <CheckCircleOutlineIcon sx={{ fontSize: 40, color: 'white' }} />
              </Box>

              <Typography variant="h5" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: '#1A1A2E', mb: 1.5 }}>
                You're on the list!
              </Typography>
              <Typography sx={{ color: '#5A5A7A', fontSize: 15, lineHeight: 1.7, maxWidth: 340, mx: 'auto' }}>
                Thanks <strong>{demoForm.name.split(' ')[0]}</strong>! We've received your request and will reach out to <strong>{demoForm.email}</strong> within 24 hours.
              </Typography>

              <Box sx={{ mt: 4, p: 2.5, bgcolor: '#F5F5FF', borderRadius: 3, display: 'inline-flex', gap: 1, alignItems: 'center' }}>
                <AccessTimeIcon sx={{ fontSize: 18, color: '#5B5BD6' }} />
                <Typography sx={{ fontSize: 13, color: '#5B5BD6', fontWeight: 600 }}>
                  Expected response: within 24 hours
                </Typography>
              </Box>

              <Box>
                <Button
                  onClick={() => { setDemoOpen(false); setDemoSubmitted(false); setDemoForm({ name: '', email: '', company: '', brandSize: '', message: '' }); }}
                  sx={{ mt: 4, color: '#5A5A7A', fontSize: 13 }}
                >
                  Close
                </Button>
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
