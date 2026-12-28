import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // During development, /api calls go to the .NET API.
    proxy: {
      '/api': 'http://localhost:5080'
    }
  }
});
