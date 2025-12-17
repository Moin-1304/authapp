import { call, put, takeLatest } from "redux-saga/effects";
import { PayloadAction } from "@reduxjs/toolkit";
import {
  loginSuccess,
  loginFailure,
  registerSuccess,
  registerFailure,
} from "../slices/authSlice";
import { LoginFormData, RegisterFormData } from "@/lib/validations/auth";
import { apiPost } from "@/lib/api";
import {
  requestOtp,
  requestOtpFailure,
  requestOtpSuccess,
  verifyOtp,
  verifyOtpFailure,
  verifyOtpLoginSuccess,
  verifyOtpResetSuccess,
  googleLoginRequest,
  googleLoginFailure,
  googleLoginSuccess,
} from "../slices/authSlice";

/**
 * Makes API call to login endpoint
 * @param data - Login form data (email and password)
 * @returns Promise with user data and token
 * @throws Error if login fails
 */
async function loginApi(data: LoginFormData) {
  return apiPost<{ message: string; user: any; token: string }, LoginFormData>("/auth/login-email", data);
}

/**
 * Makes API call to register endpoint
 * @param data - Registration form data
 * @returns Promise with user data and token
 * @throws Error if registration fails
 */
async function registerApi(data: RegisterFormData) {
  return apiPost<{ message: string; user: any; token: string }, RegisterFormData>("/auth/register", data);
}

async function requestOtpApi(data: { email: string; purpose: "login" | "reset" }) {
  return apiPost<{ message: string }, typeof data>("/auth/request-otp", data);
}

async function verifyOtpApi(data: { email: string; code: string; purpose: "login" | "reset"; newPassword?: string }) {
  return apiPost<{ message: string; user?: any; token?: string }, typeof data>("/auth/verify-otp", data);
}

async function googleLoginApi(data: { idToken: string }) {
  return apiPost<{ message: string; user: any; token: string }, typeof data>("/auth/google", data);
}

/**
 * Saga worker for handling login process
 * - Makes API call
 * - Handles success by storing token and user data
 * - Handles failure by dispatching error
 * - Redirects to home page on success
 */
export function* loginSaga(
  action: PayloadAction<LoginFormData>
): Generator<any, void, any> {
  try {
    const response = yield call(loginApi, action.payload);
    yield put(loginSuccess(response));

    // Store in localStorage
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));

    // Redirect to home
    window.location.href = "/";
  } catch (error: any) {
    yield put(loginFailure(error.message));
  }
}

/**
 * Saga worker for handling registration process
 * - Makes API call
 * - Handles success by storing token and user data
 * - Handles failure by dispatching error
 * - Redirects to home page on success
 */
export function* registerSaga(
  action: PayloadAction<RegisterFormData>
): Generator<any, void, any> {
  try {
    const response = yield call(registerApi, action.payload);
    yield put(registerSuccess(response));

    // Store in localStorage
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));

    // Redirect to home
    window.location.href = "/";
  } catch (error: any) {
    yield put(registerFailure(error.message));
  }
}

export function* requestOtpSaga(
  action: PayloadAction<{ email: string; purpose: "login" | "reset" }>
): Generator<any, void, any> {
  try {
    yield call(requestOtpApi, action.payload);
    yield put(requestOtpSuccess());
  } catch (error: any) {
    yield put(requestOtpFailure(error.message));
  }
}

export function* verifyOtpSaga(
  action: PayloadAction<{ email: string; code: string; purpose: "login" | "reset"; newPassword?: string }>
): Generator<any, void, any> {
  try {
    const response = yield call(verifyOtpApi, action.payload);
    if (action.payload.purpose === "login") {
      yield put(verifyOtpLoginSuccess({ user: response.user, token: response.token! }));
      localStorage.setItem("token", response.token!);
      localStorage.setItem("user", JSON.stringify(response.user));
      window.location.href = "/";
    } else {
      yield put(verifyOtpResetSuccess());
    }
  } catch (error: any) {
    yield put(verifyOtpFailure(error.message));
  }
}

export function* googleLoginSaga(
  action: PayloadAction<{ idToken: string }>
): Generator<any, void, any> {
  try {
    const response = yield call(googleLoginApi, action.payload);
    yield put(googleLoginSuccess({ user: response.user, token: response.token }));
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));
    window.location.href = "/";
  } catch (error: any) {
    yield put(googleLoginFailure(error.message));
  }
}

/**
 * Root auth saga that watches for auth actions
 * - Handles login requests
 * - Handles registration requests
 */
export function* watchAuth(): Generator<any, void, any> {
  yield takeLatest("auth/loginRequest", loginSaga);
  yield takeLatest("auth/registerRequest", registerSaga);
  yield takeLatest(requestOtp.type, requestOtpSaga);
  yield takeLatest(verifyOtp.type, verifyOtpSaga);
  yield takeLatest(googleLoginRequest.type, googleLoginSaga);
}
