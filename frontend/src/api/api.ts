// src/api/axios.ts
import axios, { AxiosError } from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // change for your backend
  withCredentials: true,            // send httpOnly cookies
});

type RetryConfig = any;

let isRefreshing = false;
let subscribers: Array<() => void> = [];

function subscribe(cb: () => void) {
  subscribers.push(cb);
}
function notifyAll() {
  subscribers.forEach(cb => cb());
  subscribers = [];
}

api.interceptors.response.use(
  res => res,
  async (error: AxiosError) => {
    const original = (error.config || {}) as RetryConfig;
    const status = error.response?.status;

    // Only attempt refresh on 401 once per request, and never for the token endpoint
    const isTokenEndpoint = original?.url?.includes('/auth/token');
    if (status === 401 && !original._retry && !isTokenEndpoint) {
      // Queue up if a refresh is already in progress
      if (isRefreshing) {
        return new Promise(resolve => {
          subscribe(() => resolve(api(original)));
        });
      }

      original._retry = true;
      isRefreshing = true;

      try {
        // This should set a fresh access cookie if refresh cookie is valid
        await api.get('/auth/token');
        isRefreshing = false;
        notifyAll();
        // Retry the failed request with fresh cookie now present
        return api(original);
      } catch (refreshErr) {
        isRefreshing = false;
        notifyAll();
        // Hard-redirect to login on refresh failure
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
