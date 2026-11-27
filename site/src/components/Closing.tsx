import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight } from './Icons';
import { photos } from '../content/site';

/**
 * Fechamento em tipografia grande (como o "Ends Here" da referência): as palavras chegam
 * enormes e assentam no tamanho final enquanto a forma ao fundo cresce. Termina no convite ao contato.
 */
export function Closing() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.85], reduce ? [1, 1] : [1.45, 1]);
  const spacing = useTransform(scrollYProgress, [0, 0.85], reduce ? ['-0.03em', '-0.03em'] : ['0.04em', '-0.03em']);
  const shape = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.55, 1.15]);
  const fade = useTransform(scrollYProgress, [0.55, 0.9], reduce ? [1, 1] : [0, 1]);
  const lift = useTransform(scrollYProgress, [0.55, 0.9], reduce ? [0, 0] : [24, 0]);

  return (
    <section ref={ref} className="closing" aria-labelledby="closing-title">
      <motion.div className="closing__shape" style={{ scale: shape }} aria-hidden="true">
        <img src={photos.closing.src} alt="" width={1088} height={1456} loading="lazy" decoding="async" />
      </motion.div>
      <div className="container closing__inner">
        <h2 id="closing-title" className="closing__title">
          <motion.span style={{ scale, letterSpacing: spacing }}>Quando fizer sentido,</motion.span>
          <motion.span style={{ scale, letterSpacing: spacing }}>
            <em>estou por aqui.</em>
          </motion.span>
        </h2>
        <motion.div className="closing__actions" style={{ opacity: fade, y: lift }}>
          <a className="button button--primary" href="#contato">
            Entrar em contato
            <ArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
