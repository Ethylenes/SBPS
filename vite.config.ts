import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/SBPS/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
