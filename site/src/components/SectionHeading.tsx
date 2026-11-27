import type { ReactNode } from 'react';
import { Reveal } from '../motion/Reveal';
import { SplitWords } from '../motion/SplitText';

type Props = {
  /** Mantido por compatibilidade; a numeração não é mais exibida. */
  index?: string;
  eyebrow: string;
  title: ReactNode;
  id: string;
  lead?: ReactNode;
  className?: string;
  /** Escala do título: 'lg' (padrão) ou 'xl' (capítulos de destaque). */
  size?: 'lg' | 'xl';
  /** Revelação palavra a palavra — reservada aos títulos-chave. */
  split?: boolean;
};

/**
 * Cabeçalho de capítulo: rubrica discreta + título.
 * Um único movimento por bloco; a revelação por palavras só onde `split` for pedido.
 */
export function SectionHeading({ eyebrow, title, id, lead, className = '', size = 'lg', split = false }: Props) {
  const content = (
    <>
      <p className="section-heading__rubric">{eyebrow}</p>
      <h2 id={id} className="section-heading__title">
        {split && typeof title === 'string' ? <SplitWords text={title} stagger={0.05} /> : title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </>
  );
  const cls = `section-heading section-heading--${size} ${className}`;
  return split ? <header className={cls}>{content}</header> : <Reveal as="header" className={cls}>{content}</Reveal>;
}
