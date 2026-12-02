import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import impactHandler from './api/impact.js';
import scanHandler from './api/scan.js';

function localApi() {
  const attach = (server) => {
    server.middlewares.use('/api/impact', (req, res) => impactHandler(req, res));
    server.middlewares.use('/api/scan', (req, res) => scanHandler(req, res));
  };
  return {
    name: 'local-impact-api',
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
  server: {
    host: true,
  },
});
