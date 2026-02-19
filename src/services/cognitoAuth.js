/**
 * Cognito Authentication Service
 * Wraps aws-amplify Auth calls for use across the app.
 */
import { signIn, confirmSignIn, signOut, getCurrentUser, fetchAuthSession } from 'aws-amplify/auth';

/**
 * Initiate sign-in with email (username) and password.
 * Returns the signIn output which may require CONFIRM_SIGN_IN_WITH_SMS_CODE challenge.
 */
export async function cognitoSignIn(email, password) {
  const result = await signIn({
    username: email,
    password,
  });
  return result;
}

/**
 * Confirm the MFA/OTP challenge during sign-in.
 * @param {string} code - The 6-digit OTP code
 */
export async function cognitoConfirmSignIn(code) {
  const result = await confirmSignIn({
    challengeResponse: code,
  });
  return result;
}

/**
 * Sign out the current user.
 */
export async function cognitoSignOut() {
  await signOut();
}

/**
 * Get the currently authenticated user info.
 * @returns {object|null} user attributes or null if not authenticated
 */
export async function cognitoGetCurrentUser() {
  try {
    const user = await getCurrentUser();
    return user;
  } catch {
    return null;
  }
}

/**
 * Fetch the current session and return the JWT ID token.
 * @returns {string|null} JWT token string or null
 */
export async function getJwtToken() {
  try {
    const session = await fetchAuthSession();
    const token = session?.tokens?.idToken?.toString();
    return token || null;
  } catch {
    return null;
  }
}

/**
 * Fetch session and return decoded token payload (claims).
 * @returns {object|null} token payload with custom attributes
 */
export async function getTokenPayload() {
  try {
    const session = await fetchAuthSession();
    const idToken = session?.tokens?.idToken;
    return idToken?.payload || null;
  } catch {
    return null;
  }
}
