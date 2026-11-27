import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeUp, staggerParent, viewport } from './tokens';

type Props = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'ol' | 'li' | 'p' | 'header' | 'dl';
  /** Aplica escalonamento aos filhos que usam <RevealItem>. */
  group?: boolean;
};

/**
 * Revela o conteúdo ao entrar na tela, uma única vez.
 * Com "reduzir movimento" ativado, o conteúdo é renderizado já visível, sem animação.
 */
export function Reveal({ children, className, as = 'div', group }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={group ? staggerParent : fadeUp}
    >
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'p' | 'article';
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M className={className} variants={fadeUp}>
      {children}
    </M>
  );
}
