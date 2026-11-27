import { useState } from 'react';

/**
 * Aviso exibido enquanto o conteúdo ainda tiver marcadores provisórios.
 * Some automaticamente quando `npm run check:content` não encontrar mais marcadores
 * (a verificação é feita em tempo de build — ver `__HAS_PLACEHOLDERS__` em vite.config.ts).
 */
export function ContentNotice() {
  const [hidden, setHidden] = useState(false);
  if (!__HAS_PLACEHOLDERS__ || hidden) return null;
  return (
    <aside className="content-notice" aria-label="Aviso de conteúdo provisório">
      <p>
        <strong>Versão de desenvolvimento.</strong> Os trechos <mark className="ph">destacados assim</mark> são
        provisórios e precisam ser confirmados antes da publicação.
      </p>
      <button type="button" onClick={() => setHidden(true)} aria-label="Ocultar aviso de conteúdo provisório">
        ×
      </button>
    </aside>
  );
}
