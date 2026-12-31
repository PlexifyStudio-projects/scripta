import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { notFoundTitle, pages } from './src/config/pages';

const PORT = 4540;

/** GitHub Pages sirve el sitio en /<repositorio>/; el workflow define BASE_PATH. */
function resolveBase(path = ''): string {
  const trimmed = path.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function fillPage(html: string, title: string, description: string): string {
  return html
    .replace('%PAGE_TITLE%', () => escapeHtml(title))
    .replace('%PAGE_DESCRIPTION%', () => escapeHtml(description));
}

/**
 * GitHub Pages no reescribe rutas. El build crea un HTML por página, con su título y
 * descripción, para que cada enlace directo responda bien y los buscadores lo lean.
 */
function staticPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    transformIndexHtml(html, context) {
      // En desarrollo basta con el título del inicio; la app lo cambia al navegar.
      return context.server
        ? fillPage(html, pages.home.title, pages.home.description)
        : html;
    },
    // Solo si la compilación ha ido bien: así un fallo enseña su verdadera causa.
    async writeBundle() {
      if (this.environment.config.command !== 'build') return;
      const template = await readFile(join(outDir, 'index.html'), 'utf8');
      await writeFile(join(outDir, '404.html'), fillPage(template, notFoundTitle, ''));
      for (const { path, title, description } of Object.values(pages)) {
        const folder = join(outDir, path);
        await mkdir(folder, { recursive: true });
        await writeFile(
          join(folder, 'index.html'),
          fillPage(template, title, description),
        );
      }
    },
  };
}

export default defineConfig({
  base: resolveBase(process.env.BASE_PATH),
  plugins: [react(), staticPages()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: PORT,
    strictPort: true,
    // Espera a que el archivo termine de guardarse: leerlo a medias dejaba la página en blanco.
    watch: { awaitWriteFinish: { stabilityThreshold: 200, pollInterval: 50 } },
  },
  preview: { port: PORT + 1, strictPort: true },
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: './src/test/setup.ts',
  },
});
