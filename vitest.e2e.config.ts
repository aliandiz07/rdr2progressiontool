import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['e2e/**/*.e2e.{ts,tsx}'],
    setupFiles: ['e2e/setup.ts'],
    testTimeout: 15000,
  },
});
