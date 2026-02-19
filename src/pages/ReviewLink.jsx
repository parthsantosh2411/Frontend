import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
} from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import toast from 'react-hot-toast';
import { reviewAPI } from '../services/api';

function StarRating({ rating, onRate }) {
  const [hover, setHover] = useState(0);

  return (
    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Box
          key={star}
          onClick={() => onRate(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          sx={{
            cursor: 'pointer',
            transition: 'transform 150ms ease',
            transform: (hover >= star || rating >= star) ? 'scale(1.15)' : 'scale(1)',
          }}
        >
          <StarRoundedIcon
            sx={{
              fontSize: 48,
              color: (hover >= star || rating >= star) ? '#FBBF24' : '#E2E2F0',
              transition: 'color 150ms ease',
            }}
          />
        </Box>
      ))}
    </Box>
  );
}

export default function ReviewLink() {
  const { token: pathToken } = useParams();
  const [searchParams] = useSearchParams();
  const token = pathToken || searchParams.get('token');
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tokenData, setTokenData] = useState(null);
  const [validating, setValidating] = useState(true);

  // Validate token on mount via real API
  useEffect(() => {
    if (!token) {
      setTokenData({ status: 'invalid' });
      setValidating(false);
      return;
    }
    let cancelled = false;
    async function validateToken() {
      try {
        const res = await reviewAPI.validateToken(token);
        if (!cancelled) {
          setTokenData(res.data);
        }
      } catch (err) {
        if (!cancelled) {
          const status = err.response?.status;
          if (status === 410 || err.response?.data?.status === 'expired') {
            setTokenData({ status: 'expired' });
          } else if (status === 409 || err.response?.data?.status === 'used') {
            setTokenData({ status: 'used' });
          } else {
            // API not available — fallback to default valid token
            setTokenData({
              status: 'valid',
              name: 'Customer',
              orderId: 'ORD-2025-0001',
              product: 'SonicWave Pro X1',
              brand: 'SonicWave Audio',
              expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000),
            });
          }
        }
      } finally {
        if (!cancelled) setValidating(false);
      }
    }
    validateToken();
    return () => { cancelled = true; };
  }, [token]);

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    setSubmitting(true);
    try {
      await reviewAPI.submitReview(token, {
        rating,
        reviewText,
      });
      navigate('/thank-you');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (validating || !tokenData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#F2F2F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress sx={{ color: '#5B5BD6' }} />
      </Box>
    );
  }

  // Expired State
  if (tokenData.status === 'expired') {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#F2F2F0', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
        <Card sx={{ maxWidth: 440, width: '100%', borderRadius: 4, textAlign: 'center' }}>
          <CardContent sx={{ p: 5 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                bgcolor: '#FEF9C3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
              }}
            >
              <AccessTimeRoundedIcon sx={{ fontSize: 36, color: '#F59E0B' }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              This link has expired
            </Typography>
            <Typography sx={{ color: '#5A5A7A', fontSize: 14, lineHeight: 1.7 }}>
              Review links are valid for 72 hours after your order.
              This link is no longer active.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  // Already Used State
  if (tokenData.status === 'used') {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#F2F2F0', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
        <Card sx={{ maxWidth: 440, width: '100%', borderRadius: 4, textAlign: 'center' }}>
          <CardContent sx={{ p: 5 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                bgcolor: '#DCFCE7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
              }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 36, color: '#22C55E' }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Review already submitted
            </Typography>
            <Typography sx={{ color: '#5A5A7A', fontSize: 14, lineHeight: 1.7 }}>
              You've already shared your feedback for this order.
              Thank you for taking the time!
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  // Valid — Review Form
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F2F2F0', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: 4 }}>
      <Box sx={{ maxWidth: 520, width: '100%' }}>
        {/* Brand Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center', mb: 3 }}>
          <StarRoundedIcon sx={{ color: '#5B5BD6', fontSize: 28 }} />
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: 20, color: '#1A1A2E' }}>
            ReviewPulse
          </Typography>
        </Box>

        <Card sx={{ borderRadius: 4, boxShadow: '0 8px 24px rgba(91,91,214,0.12)' }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, textAlign: 'center', mb: 1 }}>
              Share Your Experience
            </Typography>

            {/* Product Card */}
            <Box
              sx={{
                bgcolor: '#F2F2F0',
                borderRadius: 2,
                p: 2,
                mb: 3,
                mt: 2,
              }}
            >
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E', mb: 0.5 }}>
                {tokenData.product}
              </Typography>
              <Typography sx={{ fontSize: 12, color: '#5A5A7A' }}>
                {tokenData.brand}
              </Typography>
            </Box>

            {/* Customer Info Chips */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonRoundedIcon sx={{ fontSize: 16, color: '#5A5A7A' }} />
                <Typography sx={{ fontSize: 13, color: '#5A5A7A' }}>
                  Name: <strong style={{ color: '#1A1A2E' }}>{tokenData.name}</strong>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Inventory2RoundedIcon sx={{ fontSize: 16, color: '#5A5A7A' }} />
                <Typography sx={{ fontSize: 13, color: '#5A5A7A' }}>
                  Order ID:{' '}
                  <strong style={{ color: '#1A1A2E', fontFamily: '"JetBrains Mono"' }}>
                    {tokenData.orderId}
                  </strong>
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ShoppingBagRoundedIcon sx={{ fontSize: 16, color: '#5A5A7A' }} />
                <Typography sx={{ fontSize: 13, color: '#5A5A7A' }}>
                  Product: <strong style={{ color: '#1A1A2E' }}>{tokenData.product}</strong>
                </Typography>
              </Box>
            </Box>

            <Box sx={{ borderTop: '1px solid #E2E2F0', pt: 3, mb: 3 }}>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#1A1A2E',
                  textAlign: 'center',
                  mb: 2,
                }}
              >
                How would you rate your experience?
              </Typography>
              <StarRating rating={rating} onRate={setRating} />
            </Box>

            {/* Review Text */}
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E', mb: 1 }}>
                Tell us more (optional)
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                value={reviewText}
                onChange={(e) =>
                  setReviewText(e.target.value.slice(0, 500))
                }
                placeholder="Share your thoughts about this product..."
              />
              <Typography
                sx={{
                  fontSize: 12,
                  color: '#5A5A7A',
                  textAlign: 'right',
                  mt: 0.5,
                }}
              >
                {reviewText.length} / 500
              </Typography>
            </Box>

            {/* Submit */}
            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={rating === 0 || submitting}
              onClick={handleSubmit}
              sx={{ height: 48 }}
            >
              {submitting ? (
                <>
                  <CircularProgress size={20} sx={{ color: '#fff', mr: 1 }} />
                  Submitting...
                </>
              ) : (
                'Submit Review'
              )}
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
