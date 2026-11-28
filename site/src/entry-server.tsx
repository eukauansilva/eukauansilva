/**
 * Pré-renderização (build): gera o HTML de cada página para que o conteúdo já esteja
 * no HTML entregue a buscadores e prévias de compartilhamento, antes do JavaScript.
 * Usado por scripts/seo-build.mjs; não é carregado no navegador.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { LivroPage } from './livro/LivroPage';
import { PrivacyPage } from './privacy/PrivacyPage';

const pages = {
  index: App,
  livro: LivroPage,
  'politica-de-privacidade': PrivacyPage,
} as const;

export type PageName = keyof typeof pages;

export function render(page: PageName) {
  const Page = pages[page];
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
