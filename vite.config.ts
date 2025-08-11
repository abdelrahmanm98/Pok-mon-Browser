import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        server: './src/entry-server.jsx',
      },
    },
  },
  ssr: {
    noExternal: ['react', 'react-dom'],
  },
});
