import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 5173,
    // Allow specific public hostnames when requests are proxied to this dev server
    // (Some proxy setups or host header checks may block requests otherwise)
    // Add other public hostnames here as needed.
    allowedHosts: ['cmsf.halvooo.com'],
    // When developing behind a proxy or using a public hostname (e.g. cmsf.halvooo.com)
    // you can set VITE_HMR_HOST to the public host so HMR websocket connects correctly.
    hmr: process.env.VITE_HMR_HOST ? { host: process.env.VITE_HMR_HOST } : undefined,
    proxy: {
      '/api': {
        target: 'http://localhost:3003',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: true,
    port: 5173,
  },
});
