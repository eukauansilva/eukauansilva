import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/fonts';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/motion.css';
import { App } from './App';

// Enquanto as fontes carregam, o título do topo fica invisível (ele entra animado depois):
// a troca de fonte quebra as linhas de outro jeito e não deve contar como deslocamento (CLS).
const root = document.documentElement;
root.classList.add('fonts-loading');
const fontsReady = () => root.classList.remove('fonts-loading');
document.fonts?.ready.then(fontsReady, fontsReady);
window.setTimeout(fontsReady, 800);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
