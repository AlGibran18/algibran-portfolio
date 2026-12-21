import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { portfolioSeo } from './portfolio-seo.js';

export default defineConfig(({ mode }) => ({
  plugins: [react(), portfolioSeo({ ...loadEnv(mode, process.cwd(), ''), ...process.env })],
}));
