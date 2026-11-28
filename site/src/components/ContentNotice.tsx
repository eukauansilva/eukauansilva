import { useEffect, useState } from 'react';

const KEY = 'modo-apresentacao';

function initialPresentation() {
  try {
    if (new URLSearchParams(location.search).has('apresentacao')) return true;
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Aviso exibido enquanto o conteúdo ainda tiver marcadores provisórios.
 * "Ver sem destaques" (ou ?apresentacao na URL) mostra os marcadores como texto comum,
 * só para avaliar o design; o padrão continua destacado para nada ser publicado por engano.
 * Some automaticamente quando não houver mais marcadores (ver __HAS_PLACEHOLDERS__).
 */
export function ContentNotice() {
  const [hidden, setHidden] = useState(false);
  const [presenting, setPresenting] = useState(initialPresentation);

  useEffect(() => {
    document.documentElement.classList.toggle('apresentacao', presenting);
    try {
      sessionStorage.setItem(KEY, presenting ? '1' : '0');
    } catch {
      /* armazenamento indisponível */
    }
  }, [presenting]);

  if (!__HAS_PLACEHOLDERS__ || hidden) return null;
  return (
    <aside className="content-notice" aria-label="Aviso de conteúdo provisório">
      <p>
        <strong>Versão de desenvolvimento.</strong>{' '}
        {presenting ? (
          'Modo de apresentação: os trechos provisórios aparecem como texto comum.'
        ) : (
          <>
            Os trechos <mark className="ph">destacados assim</mark> são provisórios e precisam ser confirmados antes da
            publicação.
          </>
        )}
      </p>
      <button type="button" className="content-notice__toggle" aria-pressed={presenting} onClick={() => setPresenting((v) => !v)}>
        {presenting ? 'Mostrar destaques' : 'Ver sem destaques'}
      </button>
      <button
        type="button"
        className="content-notice__close"
        onClick={() => {
          setHidden(true);
          // o layout sobe ~60px: pede às medições de rolagem (Motion/Lenis) que se refaçam
          requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
        }}
        aria-label="Ocultar aviso de conteúdo provisório"
      >
        ×
      </button>
    </aside>
  );
}
