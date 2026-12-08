import axios from 'axios';

/** Every failed request becomes an ApiError with the same fields as our backend's error body. */
export class ApiError extends Error {
  constructor({ status, code, message, details }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  withCredentials: true,
  // Render's free plan sleeps when idle and can take up to a minute to wake up.
  timeout: 60_000,
});

api.interceptors.response.use(
  // Our API wraps everything in { success, data }; callers only need `data`.
  (response) => response.data?.data,
  (error) => {
    const body = error.response?.data?.error;
    const isTimeout = error.code === 'ECONNABORTED';
    return Promise.reject(
      new ApiError({
        status: error.response?.status ?? 0,
        code: body?.code ?? (isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR'),
        message: body?.message ?? 'Could not reach the server. Check your connection and try again.',
        details: body?.details,
      }),
    );
  },
);
