import { createServer, defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { pageFromPath, pageIds, paths } from './src/pages';

function staticPages(): Plugin {
  return {
    name: 'portfolio-pages',
    enforce: 'post',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = request.url?.split('?')[0] ?? '/';
        if (path === '/sitemap.xml' || path === '/robots.txt') {
          const { sitemap, robots } = await server.ssrLoadModule('/src/render.tsx');
          response.setHeader('Content-Type', path === '/sitemap.xml' ? 'application/xml' : 'text/plain');
          response.end(path === '/sitemap.xml' ? sitemap : robots);
          return;
        }
        if (pageFromPath(path)) request.url = '/index.html';
        next();
      });
    },
    async transformIndexHtml(html, context) {
      if (!context.server) return html;
      const { renderPage } = await context.server.ssrLoadModule('/src/render.tsx');
      const path = (context.originalUrl ?? context.path).split('?')[0];
      return renderPage(html, pageFromPath(path) ?? 'home');
    },
    async generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') this.error('Missing index.html template');
      const template = String(index.source);
      const server = await createServer({
        configFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, watch: null },
      });
      try {
        const { renderPage, sitemap, robots } = await server.ssrLoadModule('/src/render.tsx');
        for (const id of pageIds) {
          const source = renderPage(template, id);
          const fileName = paths[id].slice(1) + 'index.html';
          if (id === 'home') index.source = source;
          else this.emitFile({ type: 'asset', fileName, source });
        }
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), staticPages()],
});
