import { Fragment, type ReactNode } from 'react';

const TOKEN = /\[\[(.+?)\]\]/g;

/** true se o texto contém algum marcador provisório [[...]]. */
export const hasPlaceholder = (s: string) => /\[\[.+?\]\]/.test(s);

/** Remove os colchetes dos marcadores — para atributos (alt, aria-label, meta). */
export const plain = (s: string) => s.replace(TOKEN, '$1');

/**
 * Renderiza texto de conteúdo destacando os marcadores provisórios.
 * Os marcadores ficam visíveis (tracejado) para que nada seja publicado por engano.
 */
export function Tx({ children }: { children: string }): ReactNode {
  const parts = children.split(TOKEN);
  if (parts.length === 1) return children;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="ph" title="Conteúdo provisório — a confirmar">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
