import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Fragment, useRef, type ReactNode } from 'react';
import { ease, viewport } from './tokens';

/**
 * Revelação de título por palavras: cada palavra sobe de dentro de uma máscara,
 * saindo do desfoque para o foco, em sequência. O texto completo fica no DOM
 * (leitores de tela leem a frase normalmente).
 */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  onView = true,
  play,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** true: dispara ao entrar na tela; false: dispara ao montar (topo da página). */
  onView?: boolean;
  /** Controle externo: quando definido, anima para visível só quando for true. */
  play?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  if (reduce) return <span className={className}>{text}</span>;
  const trigger =
    play !== undefined
      ? { initial: 'hidden', animate: play ? 'visible' : 'hidden' }
      : onView
        ? { initial: 'hidden', whileInView: 'visible', viewport }
        : { initial: 'hidden', animate: 'visible' };
  return (
    <motion.span className={`split ${className ?? ''}`} {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__mask">
            <motion.span
              className="split__word"
              variants={{
                hidden: { y: '105%', opacity: 0, filter: 'blur(10px)' },
                visible: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease: ease.out } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {/* o espaço fica fora da máscara (inline-block descarta espaço final) */}
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

/**
 * Texto que "acende" com a rolagem: as palavras começam apagadas (18% de opacidade,
 * como na referência) e ganham cor uma a uma enquanto o bloco atravessa a tela.
 */
export function ScrollFill({ text, className, as = 'p' }: { text: string; className?: string; as?: 'p' | 'h2' | 'blockquote' }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const Tag = as;
  if (reduce)
    return (
      <Tag ref={ref as never} className={className}>
        {text}
      </Tag>
    );
  const words = text.split(' ');
  return (
    <Tag ref={ref as never} className={`fill ${className ?? ''}`}>
      <span className="visually-hidden">{text}</span>
      {words.map((w, i) => (
        <FillWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
          {i < words.length - 1 ? ' ' : null}
        </FillWord>
      ))}
    </Tag>
  );
}

function FillWord({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }}>
      {children}
    </motion.span>
  );
}
