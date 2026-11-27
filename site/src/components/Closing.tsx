import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { photos } from '../content/site';
import { ArrowRight } from './Icons';

/**
 * Fechamento: a foto da janela ocupa a tela de ponta a ponta e se aproxima devagar;
 * o título assenta do tamanho grande para o final. Uma única cena, sem área vazia.
 */
export function Closing() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.18, 1]);
  const titleScale = useTransform(scrollYProgress, [0.2, 0.9], reduce ? [1, 1] : [1.25, 1]);
  const fade = useTransform(scrollYProgress, [0.6, 0.95], reduce ? [1, 1] : [0, 1]);
  const lift = useTransform(scrollYProgress, [0.6, 0.95], reduce ? [0, 0] : [16, 0]);

  return (
    <section ref={ref} className="closing" aria-labelledby="closing-title">
      <motion.img
        className="closing__photo"
        src={photos.closing.src}
        alt=""
        width={1088}
        height={1456}
        loading="lazy"
        decoding="async"
        style={{ scale: photoScale }}
      />
      <div className="closing__veil" aria-hidden="true" />
      <div className="container closing__inner">
        <h2 id="closing-title" className="closing__title">
          <motion.span style={{ scale: titleScale }}>Quando fizer sentido,</motion.span>
          <motion.span style={{ scale: titleScale }}>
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
