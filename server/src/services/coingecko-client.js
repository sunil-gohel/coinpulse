import axios from 'axios';
import { env } from '../config/env.js';

// The only place in the app that talks to CoinGecko (see ARCHITECTURE.md §6).
export const coingecko = axios.create({
  baseURL: env.COINGECKO_BASE_URL,
  timeout: 10_000,
  headers: { 'x-cg-demo-api-key': env.COINGECKO_API_KEY },
});

// Logs every real upstream call, so we can see the cache working (ACCEPTANCE_CRITERIA F2).
if (env.NODE_ENV === 'development') {
  coingecko.interceptors.request.use((config) => {
    console.log(`[coingecko] GET ${config.url}`);
    return config;
  });
}

// Axios errors carry the full request config, including the API key header.
// Re-throw a plain error with only the status, so the key can never end up in logs.
coingecko.interceptors.response.use(undefined, (error) => {
  const reason = error.response?.status ?? error.code ?? 'network error';
  const upstreamError = new Error(`CoinGecko request failed (${reason})`);
  upstreamError.status = error.response?.status;
  return Promise.reject(upstreamError);
});
