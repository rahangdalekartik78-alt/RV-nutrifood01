import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: false,
    proxy: process.env.VITE_ENABLE_API_PROXY === 'true'
      ? { '/api': 'http://localhost:4000' }
      : {},
  },
});
