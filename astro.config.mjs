import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  server: { host: '127.0.0.1', port: 4321 },
  vite: {
    server: { strictPort: true },
    preview: { strictPort: true },
    build: { assetsInlineLimit: 0 },
  },
  devToolbar: { enabled: false },
});
