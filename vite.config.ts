import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import viteCompression from 'vite-plugin-compression';

export default defineConfig(({ mode }) => {
  loadEnv(mode, '.', '');
  return {
    plugins: [
      react(),
      tailwindcss(),
      viteCompression({
        algorithm: 'gzip',
        ext: '.gz',
        threshold: 10240,
      }),
      viteCompression({
        algorithm: 'brotliCompress',
        ext: '.br',
        threshold: 10240,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      target: ['es2022', 'chrome100', 'edge100', 'firefox100', 'safari15.4'],
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('commonjsHelpers') || id.includes('vite/preload-helper') || id.includes('vite/modulepreload-polyfill')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules')) {
              if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/react-router') || id.includes('/scheduler/')) {
                return 'vendor-react';
              }
              if (id.includes('/firebase/') || id.includes('/@firebase/')) return 'vendor-firebase';
              if (id.includes('/framer-motion/') || id.includes('/motion/')) return 'vendor-motion';
              if (id.includes('/lucide-react/')) return 'vendor-icons';
              if (id.includes('/three/') || id.includes('/@react-three/')) return 'vendor-three';
              if (id.includes('/recharts/') || id.includes('/d3-')) return 'vendor-charts';
              if (id.includes('/jspdf/') || id.includes('/jspdf-autotable/') || id.includes('/html2canvas/')) return 'vendor-pdf';
              if (id.includes('/xlsx/')) return 'vendor-xlsx';
              if (id.includes('/react-markdown/') || id.includes('/rehype') || id.includes('/remark') || id.includes('/unified/')) {
                return 'vendor-markdown';
              }
            }
          }
        }
      }
    }
  };
});
