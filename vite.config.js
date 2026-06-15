import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

function servePublicHtml() {
  return {
    name: 'serve-public-html',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          let html = fs.readFileSync(resolve(__dirname, 'public/index.html'), 'utf8');
          html = html
            .replace(
              '<script src="/dist/assets/main.js"></script>',
              '<script type="module" src="/src/main.js"></script>'
            )
            .replace(/<link rel="stylesheet" href="\/dist\/assets\/main\.css">\s*/g, '');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public/assets',
  plugins: [servePublicHtml()],
  build: {
    outDir: 'public/dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/main.js'),
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
