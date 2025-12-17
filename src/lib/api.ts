import axios, { AxiosInstance, AxiosRequestConfig, AxiosHeaders } from "axios";

/**
 * Centralized API service for sagas and other data-fetching code.
 * - Reads configuration from environment variables.
 * - Injects Authorization header from localStorage (if available).
 * - Provides small, typed helpers for common HTTP verbs.
 * - Supports optional mock mode for frontend-only development.
 */

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || ""
).replace(/\/$/, "");

export const API_USE_MOCKS = process.env.NEXT_PUBLIC_API_USE_MOCKS === "true";

function hasExternalBackendConfigured(): boolean {
  return API_BASE_URL.length > 0;
}

function normalizePath(path: string): string {
  if (!path) return "/";
  return path.startsWith("/") ? path : `/${path}`;
}

// Axios instance configured with baseURL when provided
const api: AxiosInstance = axios.create({
  baseURL: hasExternalBackendConfigured() ? API_BASE_URL : undefined,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Authorization header (if token in localStorage)
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      if (!config.headers) {
        config.headers = new AxiosHeaders();
      }
      const headers: any = config.headers;
      if (typeof headers.set === "function") {
        headers.set("Authorization", `Bearer ${token}`);
      } else {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }
  }
  return config;
});

// Normalize errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const apiMessage =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong while contacting the server";
    return Promise.reject(new Error(apiMessage));
  }
);

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/**
 * Optional mock handling for frontend-only mode.
 * Only active when:
 * - NEXT_PUBLIC_API_USE_MOCKS === 'true'
 * - AND no API_BASE_URL is set
 */
function maybeMock<T>(
  method: HttpMethod,
  path: string,
  body?: unknown
): T | null {
  if (!API_USE_MOCKS || hasExternalBackendConfigured()) {
    return null;
  }

  const url = normalizePath(path);

  // Auth mocks
  if (method === "POST" && url === "/login") {
    const { email } = (body as any) || {};
    return {
      message: "Login successful (mock)",
      user: {
        id: "mock-user-id",
        firstName: "Demo",
        lastName: "User",
        email,
      },
      token: "mock-token",
    } as unknown as T;
  }

  if (method === "POST" && url === "/register") {
    const { firstName, lastName, email } = (body as any) || {};
    return {
      message: "User registered successfully (mock)",
      user: {
        id: "mock-user-id",
        firstName,
        lastName,
        email,
      },
      token: "mock-token",
    } as unknown as T;
  }

  return null;
}

export async function apiGet<T>(
  path: string,
  config?: AxiosRequestConfig
): Promise<T> {
  const mocked = maybeMock<T>("GET", path);
  if (mocked) return mocked;
  const url = hasExternalBackendConfigured()
    ? normalizePath(path)
    : `/api${normalizePath(path)}`;
  const res = await api.get<T>(url, config);
  return res.data;
}

export async function apiPost<T, B = unknown>(
  path: string,
  body?: B,
  config?: AxiosRequestConfig
): Promise<T> {
  const mocked = maybeMock<T>("POST", path, body);
  if (mocked) return mocked;
  const url = hasExternalBackendConfigured()
    ? normalizePath(path)
    : `/api${normalizePath(path)}`;
  const res = await api.post<T>(url, body, config);
  return res.data;
}

export async function apiPut<T, B = unknown>(
  path: string,
  body?: B,
  config?: AxiosRequestConfig
): Promise<T> {
  const mocked = maybeMock<T>("PUT", path, body);
  if (mocked) return mocked;
  const url = hasExternalBackendConfigured()
    ? normalizePath(path)
    : `/api${normalizePath(path)}`;
  const res = await api.put<T>(url, body, config);
  return res.data;
}

export async function apiPatch<T, B = unknown>(
  path: string,
  body?: B,
  config?: AxiosRequestConfig
): Promise<T> {
  const mocked = maybeMock<T>("PATCH", path, body);
  if (mocked) return mocked;
  const url = hasExternalBackendConfigured()
    ? normalizePath(path)
    : `/api${normalizePath(path)}`;
  const res = await api.patch<T>(url, body, config);
  return res.data;
}

export async function apiDelete<T>(
  path: string,
  config?: AxiosRequestConfig
): Promise<T> {
  const mocked = maybeMock<T>("DELETE", path);
  if (mocked) return mocked;
  const url = hasExternalBackendConfigured()
    ? normalizePath(path)
    : `/api${normalizePath(path)}`;
  const res = await api.delete<T>(url, config);
  return res.data;
}

export default api;
