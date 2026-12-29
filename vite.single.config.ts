/** يبني التطبيق كملف HTML واحد يعمل بنقرتين دون خادم أو إنترنت */
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'no-pwa',
      resolveId: (id) => (id === 'virtual:pwa-register' ? '\0pwa' : null),
      load: (id) => (id === '\0pwa' ? 'export const registerSW = () => {}' : null),
    },
    viteSingleFile(),
    { name: 'drop-icons', enforce: 'post', transformIndexHtml: (h) => h.replace(/<link rel="(apple-touch-icon|icon)"[^>]*>/g, '') },
  ],
  build: { outDir: 'dist-single', assetsInlineLimit: 100_000_000, copyPublicDir: false },
});
