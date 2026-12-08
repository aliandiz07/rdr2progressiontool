import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('/src/data/missions')) return 'data-missions';
          if (id.includes('/src/data/worldLoot')) return 'data-world-loot';
          if (id.includes('/src/data/documentArchive')) return 'data-document-archive';
          if (
            id.includes('/src/data/worldAndSide') ||
            id.includes('/src/data/strangerParts')
          ) {
            return 'data-world';
          }
          if (id.includes('/src/data/craftingAndTrapper')) return 'data-crafting';
          if (
            id.includes('/src/data/compendium') ||
            id.includes('/src/data/cigaretteCards')
          ) {
            return 'data-compendium';
          }
        },
      },
    },
  },
});
