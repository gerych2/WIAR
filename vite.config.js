import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base — имя репозитория, чтобы сайт работал на gerych2.github.io/WIAR/
export default defineConfig({
  plugins: [react()],
  base: '/WIAR/',
});
