import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LoginFormData, RegisterFormData } from '@/lib/validations/auth';

/**
 * Authentication state interface
 * @property user - Currently logged in user data
 * @property token - JWT authentication token
 * @property loading - Loading state for auth operations
 * @property error - Error message if auth operation fails
 */
interface AuthState {
  user: any | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  otpRequested: boolean;
}

/**
 * Initial state for auth slice
 * Attempts to get token from localStorage if available
 */
const initialState: AuthState = {
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  loading: false,
  error: null,
  otpRequested: false,
};

/**
 * Auth slice with reducers for handling authentication state
 * Includes actions for:
 * - Login (request, success, failure)
 * - Register (request, success, failure)
 * - Logout
 */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login actions
    loginRequest: (state, action: PayloadAction<LoginFormData>) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // OTP login/forgot/reset
    requestOtp: (state, action: PayloadAction<{ email: string; purpose: 'login' | 'reset' }>) => {
      state.loading = true;
      state.error = null;
      state.otpRequested = false;
    },
    requestOtpSuccess: (state) => {
      state.loading = false;
      state.otpRequested = true;
    },
    requestOtpFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    verifyOtp: (state, action: PayloadAction<{ email: string; code: string; purpose: 'login' | 'reset'; newPassword?: string }>) => {
      state.loading = true;
      state.error = null;
    },
    verifyOtpLoginSuccess: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
      state.otpRequested = false;
    },
    verifyOtpResetSuccess: (state) => {
      state.loading = false;
      state.error = null;
      state.otpRequested = false;
    },
    verifyOtpFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Google login
    googleLoginRequest: (state, action: PayloadAction<{ idToken: string }>) => {
      state.loading = true;
      state.error = null;
    },
    googleLoginSuccess: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    googleLoginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Register actions
    registerRequest: (state, action: PayloadAction<RegisterFormData>) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    registerFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Logout action - clears user data and token
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    },
  },
});

// Export actions for use in components and sagas
export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
  logout,
    requestOtp,
    requestOtpSuccess,
    requestOtpFailure,
    verifyOtp,
    verifyOtpLoginSuccess,
    verifyOtpResetSuccess,
    verifyOtpFailure,
    googleLoginRequest,
    googleLoginSuccess,
    googleLoginFailure,
} = authSlice.actions;

export default authSlice.reducer;
