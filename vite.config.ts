import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';

function currentGitHash() {
  try {
    return execSync('git rev-parse --short=8 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim() || 'unknown';
  } catch {
    return 'unknown';
  }
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-dev-git-hash',
      apply: 'serve',
      transformIndexHtml(html) {
        return html.replaceAll('__VERSION__', currentGitHash());
      },
    },
    {
      name: 'serve-game-entries',
      // Files in `public/` are served as assets by Vite, but its dev server
      // does not resolve their directory URLs to `index.html`. Keep the game
      // URLs tidy while mapping them to their static game documents.
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (!req.url) return next();

          const url = new URL(req.url, 'http://vite.local');
          if (url.pathname === '/game' || url.pathname === '/game/') {
            req.url = `/game/index.html${url.search}`;
            return next();
          }
          for (const game of ['candy', 'tictactoe', 'memory', 'playlist']) {
            if (url.pathname === `/game/${game}` || url.pathname === `/game/${game}/`) {
              req.url = `/game/${game}/index.html${url.search}`;
              return next();
            }
          }
          if (url.pathname === '/productivity/memory-build' || url.pathname === '/productivity/memory-build/') {
            req.url = `/productivity/memory-build/index.html${url.search}`;
          }
          next();
        });
      },
    },
  ],
  server: { port: 5173, host: true },
});
