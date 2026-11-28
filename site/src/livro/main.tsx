import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/fonts';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/sections.css';
import '../styles/motion.css';
import '../styles/livro.css';
import { LivroPage } from './LivroPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LivroPage />
  </StrictMode>,
);
