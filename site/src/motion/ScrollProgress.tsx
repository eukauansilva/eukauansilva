import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/** Linha fina de progresso no pé da tela, como na referência. Decorativa. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}
