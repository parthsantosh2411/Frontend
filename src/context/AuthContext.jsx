import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  cognitoSignIn,
  cognitoConfirmSignIn,
  cognitoSignOut,
  cognitoGetCurrentUser,
  getJwtToken,
  getTokenPayload,
} from '../services/cognitoAuth';

const AuthContext = createContext(null);

/**
 * Map Cognito custom:role attribute to application role.
 */
const ROLE_MAP = {
  super_admin: 'SUPER_ADMIN',
  brand_admin: 'BRAND_ADMIN',
  brand_viewer: 'BRAND_VIEWER',
  SUPER_ADMIN: 'SUPER_ADMIN',
  BRAND_ADMIN: 'BRAND_ADMIN',
  BRAND_VIEWER: 'BRAND_VIEWER',
};

const TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('rp_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [otpVerified, setOtpVerified] = useState(() => {
    try {
      return sessionStorage.getItem('rp_otp_verified') === 'true';
    } catch {
      return false;
    }
  });
  const [cognitoSession, setCognitoSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef(null);
  const navigateRef = useRef(null);

  const isAuthenticated = !!user;

  // ── Logout ──
  const logout = useCallback(async () => {
    try {
      await cognitoSignOut();
    } catch {
      // Already signed out or no session
    }
    setUser(null);
    setOtpVerified(false);
    setCognitoSession(null);
    sessionStorage.removeItem('rp_user');
    sessionStorage.removeItem('rp_otp_verified');
    clearTimeout(timerRef.current);
    if (navigateRef.current) {
      navigateRef.current('/login');
    }
  }, []);

  // ── Inactivity timer ──
  const resetTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      logout();
      toast.error('Session expired due to inactivity.');
    }, TIMEOUT_MS);
  }, [logout]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((e) => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      clearTimeout(timerRef.current);
    };
  }, [isAuthenticated, resetTimer]);

  // ── Check for existing Cognito session on mount ──
  useEffect(() => {
    async function checkSession() {
      try {
        const currentUser = await cognitoGetCurrentUser();
        if (currentUser) {
          const payload = await getTokenPayload();
          if (payload) {
            const rawRole = payload['custom:role'] || 'BRAND_VIEWER';
            const role = ROLE_MAP[rawRole] || 'BRAND_VIEWER';
            const userData = {
              email: payload.email || currentUser.username,
              name: payload['custom:name'] || payload.name || payload.email || currentUser.username,
              role,
              brand: payload['custom:brand'] || null,
            };
            setUser(userData);
            sessionStorage.setItem('rp_user', JSON.stringify(userData));
            if (sessionStorage.getItem('rp_otp_verified') === 'true') {
              setOtpVerified(true);
            }
          }
        }
      } catch {
        // No existing session
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  // ── Login (Step 1: email + password → Cognito signIn) ──
  const login = useCallback(
    async (email, password) => {
      try {
        const result = await cognitoSignIn(email, password);

        if (
          result.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_SMS_CODE' ||
          result.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_CUSTOM_CHALLENGE' ||
          result.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_TOTP_CODE'
        ) {
          // MFA challenge required — store partial session info
          const userData = {
            email,
            name: email.split('@')[0],
            role: null,
            brand: null,
          };
          setUser(userData);
          sessionStorage.setItem('rp_user', JSON.stringify(userData));
          setCognitoSession(result);
          resetTimer();
          return { success: true, challengeRequired: true };
        }

        if (result.isSignedIn) {
          // No MFA — directly signed in
          const payload = await getTokenPayload();
          const rawRole = payload?.['custom:role'] || 'BRAND_VIEWER';
          const role = ROLE_MAP[rawRole] || 'BRAND_VIEWER';
          const userData = {
            email: payload?.email || email,
            name: payload?.['custom:name'] || payload?.name || email.split('@')[0],
            role,
            brand: payload?.['custom:brand'] || null,
          };
          setUser(userData);
          sessionStorage.setItem('rp_user', JSON.stringify(userData));
          setOtpVerified(true);
          sessionStorage.setItem('rp_otp_verified', 'true');
          resetTimer();
          return { success: true, challengeRequired: false };
        }

        return { success: false, error: 'Sign-in failed' };
      } catch (err) {
        console.error('Login error:', err);
        const message =
          err.message || err.name || 'Invalid email or password';
        return { success: false, error: message };
      }
    },
    [resetTimer]
  );

  // ── Verify OTP (Step 2: confirm MFA challenge) ──
  const verifyOtp = useCallback(
    async (code) => {
      try {
        const result = await cognitoConfirmSignIn(code);

        if (result.isSignedIn) {
          const payload = await getTokenPayload();
          const rawRole = payload?.['custom:role'] || 'BRAND_VIEWER';
          const role = ROLE_MAP[rawRole] || 'BRAND_VIEWER';
          const userData = {
            email: payload?.email || user?.email,
            name: payload?.['custom:name'] || payload?.name || user?.email?.split('@')[0],
            role,
            brand: payload?.['custom:brand'] || null,
          };
          setUser(userData);
          sessionStorage.setItem('rp_user', JSON.stringify(userData));
          setOtpVerified(true);
          sessionStorage.setItem('rp_otp_verified', 'true');
          resetTimer();
          return { success: true };
        }

        return { success: false, error: 'Verification failed' };
      } catch (err) {
        console.error('OTP verification error:', err);
        const message = err.message || 'Incorrect code. Please try again.';
        return { success: false, error: message };
      }
    },
    [user, resetTimer]
  );

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    otpVerified,
    setOtpVerified,
    verifyOtp,
    navigateRef,
    loading,
    cognitoSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
