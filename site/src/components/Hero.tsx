import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { hero, profile } from '../content/site';
import { Tx } from '../lib/text';
import { useIntroDone } from '../motion/Intro';
import { SplitWords } from '../motion/SplitText';
import { duration, ease, stagger } from '../motion/tokens';
import { ArrowRight } from './Icons';

export function Hero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone(); // a entrada do topo começa quando a abertura termina
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Ao sair do topo: a moldura desce devagar (parallax) e o texto sobe e esmaece (só transform/opacity).
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const copyOpacity = useTransform(scrollYProgress, [0.35, 1], [1, reduce ? 1 : 0.35]);

  const line = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: '0.35em', filter: 'blur(6px)' },
          animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
          transition: { duration: duration.slow, ease: ease.out, delay: 0.35 + i * stagger * 1.5 },
        };

  return (
    <section id="inicio" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p className="eyebrow" {...line(0)}>
            <Tx>{profile.role}</Tx>
            <span className="eyebrow__dot" aria-hidden="true" />
            <Tx>{profile.crp}</Tx>
          </motion.p>

          <h1 id="hero-title" className="hero__title">
            {hero.headline.map((text, i) => (
              <span className="hero__line" key={i}>
                {i === hero.headline.length - 1 ? (
                  <em>
                    <SplitWords text={text} play={ready} delay={i * 0.18} />
                  </em>
                ) : (
                  <SplitWords text={text} play={ready} delay={i * 0.18} />
                )}
              </span>
            ))}
          </h1>

          {/* Maior bloco de texto do topo (elemento de LCP): fica opaco desde o início e só desliza levemente. */}
          <motion.p
            className="hero__intro"
            initial={reduce ? false : { y: 12 }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.3 }}
          >
            {hero.intro}
          </motion.p>

          <motion.div className="hero__actions" {...line(3)}>
            <a className="button button--primary" href="#contato">
              Entrar em contato
              <ArrowRight />
            </a>
            <a className="button button--ghost" href="#sobre">
              Conhecer minha trajetória
            </a>
          </motion.div>

          <motion.dl className="hero__facts" {...line(4)}>
            {hero.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  <Tx>{f.value}</Tx>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div className="hero__visual" style={{ y: frameY }}>
          <motion.figure
            className="arch"
            initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
            transition={{ duration: duration.slower, ease: ease.out, delay: 0.15 }}
          >
            {profile.portrait.src ? (
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={720}
                height={960}
                fetchPriority="high"
              />
            ) : (
              <>
                <ArchArt reduce={!!reduce} ready={ready} />
                <figcaption className="arch__caption">
                  <mark className="ph">Espaço reservado para o retrato profissional</mark>
                </figcaption>
              </>
            )}
          </motion.figure>
          <svg className="hero__orbit" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

/** Composição abstrata provisória: linhas orgânicas e formas suaves, sem simbolismo clínico. */
function ArchArt({ reduce, ready }: { reduce: boolean; ready: boolean }) {
  const draw = (i: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: ready ? { pathLength: 1, opacity: 1 } : undefined,
          transition: { duration: 2.2, ease: ease.out, delay: 0.6 + i * 0.25 },
        };
  return (
    <svg className="arch__art" viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="250" cy="150" r="70" fill="var(--sand)" />
      <ellipse cx="120" cy="380" rx="150" ry="90" fill="var(--paper-deep)" />
      <motion.path
        d="M-10 330 C 60 250, 140 300, 190 240 S 300 170, 380 210"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
        {...draw(0)}
      />
      <motion.path
        d="M-10 370 C 80 300, 150 350, 210 290 S 310 240, 380 270"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
        {...draw(1)}
      />
      <motion.path
        d="M-10 410 C 90 350, 170 400, 230 340 S 320 310, 380 330"
        fill="none"
        stroke="var(--taupe)"
        strokeWidth="1"
        strokeLinecap="round"
        {...draw(2)}
      />
    </svg>
  );
}
