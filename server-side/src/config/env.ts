// Environment configuration
export const ENV = {
  // When developing locally without a proxy, set `VITE_API_BASE_URL` to
  // `http://localhost:3000`. In hosted environments prefer leaving this
  // unset so requests are made relative to the current origin (`/api/...`),
  // or explicitly set it to the backend host (e.g. `https://cmsb.halvooo.com`).
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? '',
  API_TIMEOUT: 30000,
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

export default ENV;
