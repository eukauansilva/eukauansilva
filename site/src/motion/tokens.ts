import type { Transition, Variants } from 'motion/react';

/**
 * Sistema de movimento — um único vocabulário para todo o site.
 * Curvas suaves e desaceleradas (sem molas exageradas), distâncias curtas,
 * durações curtas para feedback e um pouco mais longas apenas para entradas.
 */
export const ease = {
  /** Desaceleração longa: entradas e revelações. */
  out: [0.22, 1, 0.36, 1] as const,
  /** Simétrica: trocas de estado. */
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = {
  fast: 0.2, // feedback de interação
  base: 0.45, // trocas de estado
  slow: 0.8, // entradas de seção
  slower: 1.2, // revelação de imagem / desenho de linha
};

export const distance = { sm: 8, md: 18 };

export const stagger = 0.07;

export const transition = {
  enter: { duration: duration.slow, ease: ease.out } satisfies Transition,
  state: { duration: duration.base, ease: ease.inOut } satisfies Transition,
  feedback: { duration: duration.fast, ease: ease.out } satisfies Transition,
};

/** Revelação padrão: leve subida + opacidade. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance.md },
  visible: { opacity: 1, y: 0, transition: transition.enter },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
};

/** Margem do viewport: dispara um pouco antes de o elemento entrar por completo. */
export const viewport = { once: true, margin: '0px 0px -8% 0px' } as const;
