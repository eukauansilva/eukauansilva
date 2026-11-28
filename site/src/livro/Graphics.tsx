import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ease } from '../motion/tokens';

/**
 * Motion graphics da página do livro — metáforas da psicologia, sem clichês clínicos.
 * Todos são decorativos (aria-hidden) e, com "reduzir movimento", aparecem no estado final.
 */

/* Mesma estrutura de comandos (M + 6 C) para o Motion interpolar o traçado. */
const TANGLED =
  'M20 150 C 80 40, 160 260, 200 150 C 240 40, 120 60, 180 170 C 240 280, 330 40, 300 140 C 270 240, 420 260, 380 130 C 340 20, 470 60, 480 160 C 490 260, 560 200, 580 150';
const CALM =
  'M20 150 C 60 105, 100 195, 140 150 C 180 105, 220 195, 260 150 C 300 105, 340 195, 380 150 C 420 105, 460 195, 500 150 C 530 120, 555 172, 570 150 C 574 145, 577 150, 580 150';

/** Fio que se desembaraça: de confuso a calmo (confusão → clareza). */
export function UntanglingThread({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg className={`thread ${className}`} viewBox="0 0 600 300" aria-hidden="true" preserveAspectRatio="none">
      <motion.path
        d={reduce ? CALM : TANGLED}
        animate={reduce ? undefined : { d: CALM }}
        transition={{ duration: 2.6, ease: ease.inOut, delay: 0.8 }}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <motion.path
        d={reduce ? CALM : TANGLED}
        animate={reduce ? undefined : { d: CALM }}
        transition={{ duration: 2.6, ease: ease.inOut, delay: 0.95 }}
        fill="none"
        stroke="var(--taupe)"
        strokeWidth="0.8"
        strokeLinecap="round"
        transform="translate(0 14)"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Limites: dois círculos sobrepostos ("você" e "o outro") se separam com a rolagem
 * até ficarem lado a lado — o que é seu e o que é do outro.
 */
export function BoundaryCircles() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] });
  const leftX = useTransform(scrollYProgress, [0, 1], reduce ? [-62, -62] : [-14, -62]);
  const rightX = useTransform(scrollYProgress, [0, 1], reduce ? [62, 62] : [14, 62]);
  const overlapOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [0, 0] : [0.14, 0]);
  const youX = useTransform(leftX, (v) => v + 62);
  const otherX = useTransform(rightX, (v) => v - 62);
  return (
    <div ref={ref} className="boundary" aria-hidden="true">
      <svg viewBox="-160 -90 320 180">
        <motion.circle r="58" className="boundary__you" style={{ x: leftX }} />
        <motion.circle r="58" className="boundary__other" style={{ x: rightX }} />
        <motion.ellipse rx="14" ry="44" className="boundary__overlap" style={{ opacity: overlapOpacity }} />
        <motion.text x={-62} y="5" textAnchor="middle" className="boundary__label" style={{ x: youX }}>
          você
        </motion.text>
        <motion.text x={62} y="5" textAnchor="middle" className="boundary__label" style={{ x: otherX }}>
          o outro
        </motion.text>
      </svg>
    </div>
  );
}

/** Ícone "Entender": névoa que clareia (um círculo desfocado ganha nitidez). */
function FogIcon({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 80 80">
      <motion.circle
        cx="40"
        cy="40"
        r="20"
        fill="var(--accent)"
        initial={reduce ? false : { filter: 'blur(9px)', opacity: 0.35, scale: 1.25 }}
        whileInView={{ filter: 'blur(0px)', opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 1.6, ease: ease.out }}
      />
      <circle cx="40" cy="40" r="30" fill="none" stroke="var(--line)" strokeDasharray="2 4" />
    </svg>
  );
}

/** Ícone "Nomear": pontos soltos que se conectam por uma linha. */
function ConnectIcon({ reduce }: { reduce: boolean }) {
  const pts = [
    [14, 56],
    [32, 26],
    [50, 48],
    [68, 20],
  ];
  return (
    <svg viewBox="0 0 80 80">
      <motion.path
        d={`M${pts.map((p) => p.join(' ')).join(' L')}`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 1.4, ease: ease.inOut, delay: 0.2 }}
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="var(--ivory)" stroke="var(--ink)" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

/** Ícone "Reconstruir": pedras que se equilibram, uma a uma. */
function StonesIcon({ reduce }: { reduce: boolean }) {
  const stones = [
    { cx: 40, cy: 64, rx: 22, ry: 8, fill: 'var(--taupe)' },
    { cx: 41, cy: 49, rx: 16, ry: 7, fill: 'var(--sand)' },
    { cx: 39, cy: 36, rx: 11, ry: 6, fill: 'var(--accent)' },
  ];
  return (
    <svg viewBox="0 0 80 80">
      {stones.map((s, i) => (
        <motion.ellipse
          key={i}
          {...s}
          initial={reduce ? false : { y: -26, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.7, ease: ease.out, delay: 0.25 + i * 0.32 }}
        />
      ))}
    </svg>
  );
}

export function StepIcon({ index }: { index: number }) {
  const reduce = !!useReducedMotion();
  const Icon = [FogIcon, ConnectIcon, StonesIcon][index % 3];
  return (
    <div className="step-icon" aria-hidden="true">
      <Icon reduce={reduce} />
    </div>
  );
}

/** Ondas: "ruído" (informação solta) × "calma" (o livro). Estáticas; ilustram a comparação. */
export function NoiseWave() {
  return (
    <svg className="wave" viewBox="0 0 160 30" aria-hidden="true">
      <polyline
        points="0,15 8,6 14,24 22,4 28,22 36,9 42,27 50,3 58,20 64,8 72,26 80,5 88,21 94,10 102,25 110,4 118,19 124,9 132,26 140,6 148,22 160,12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function CalmWave() {
  return (
    <svg className="wave" viewBox="0 0 160 30" aria-hidden="true">
      <path d="M0 15 C 20 5, 40 25, 60 15 S 100 5, 120 15 S 150 22, 160 15" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Círculo de respiração (4 s inspirando, 4 s expirando). O único movimento contínuo da
 * página — com propósito: convidar a uma pausa. Parado com "reduzir movimento".
 */
export function BreathingCircle() {
  return (
    <div className="breath" aria-hidden="true">
      <span className="breath__ring breath__ring--3" />
      <span className="breath__ring breath__ring--2" />
      <span className="breath__ring breath__ring--1" />
      <span className="breath__label breath__label--in">inspire</span>
      <span className="breath__label breath__label--out">expire</span>
    </div>
  );
}
