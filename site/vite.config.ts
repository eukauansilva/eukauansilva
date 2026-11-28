import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Detecta marcadores provisórios [[...]] no conteúdo para exibir o aviso de versão de desenvolvimento.
const hasPlaceholders = ['src/content', 'src/privacy'].some((dir) => {
  const abs = resolve(import.meta.dirname, dir);
  return readdirSync(abs).some((f) => /\[\[.+?\]\]/.test(readFileSync(resolve(abs, f), 'utf8')));
});

// Site estático com duas páginas: a página principal e a política de privacidade.
// `base: './'` permite publicar em qualquer subpasta (ex.: GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react()],
  define: { __HAS_PLACEHOLDERS__: JSON.stringify(hasPlaceholders) },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacidade: resolve(import.meta.dirname, 'politica-de-privacidade.html'),
        livro: resolve(import.meta.dirname, 'livro.html'),
      },
    },
  },
});
