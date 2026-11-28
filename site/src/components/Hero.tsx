import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Fragment, useEffect, useState } from 'react';
import { hero, photos, profile } from '../content/site';
import { Tx } from '../lib/text';
import { useIntroDone } from '../motion/Intro';
import { SplitWords } from '../motion/SplitText';
import { ease } from '../motion/tokens';
import { ArrowRight } from './Icons';

/**
 * Topo: a foto cobre a seção inteira e o texto fica centralizado sobre ela.
 * Ao rolar, o texto sobe e desaparece e a foto esmaece junto (sem zoom),
 * enquanto a seção seguinte sobe por cima. Só opacity/transform.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  // O topo é sempre o início da página: a saída é medida pela própria rolagem (0 → altura da tela).
  const { scrollY } = useScroll();
  // 900 = valor neutro na pré-renderização (sem window); corrigido no primeiro efeito.
  const [vh, setVh] = useState(() => (typeof window === 'undefined' ? 900 : window.innerHeight));
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const scrollYProgress = useTransform(scrollY, [0, vh], [0, 1], { clamp: true });

  // texto: sobe e some na primeira metade da saída
  const copyY = useTransform(scrollYProgress, [0, 0.6], [0, reduce ? 0 : -140]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, reduce ? 1 : 0]);
  // foto: esmaece junto, um pouco mais devagar, e fica para trás (parallax leve, sem zoom)
  const photoOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%']);

  const enter = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: ready ? { opacity: 1, y: 0 } : undefined,
          transition: { duration: 0.7, ease: ease.out, delay: 0.45 + i * 0.08 },
        };

  const img = profile.portrait.src ? profile.portrait : photos.hero;

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <motion.div className="hero__media" style={{ opacity: photoOpacity, y: photoY }}>
        <img src={img.src} alt={img.alt} width={1088} height={1456} fetchPriority="high" />
        <div className="hero__veil" aria-hidden="true" />
      </motion.div>

      <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
        <motion.p className="hero__kicker" {...enter(0)}>
          <Tx>{profile.role}</Tx>
          <span aria-hidden="true"> — </span>
          <Tx>{profile.crp}</Tx>
        </motion.p>

        <h1 id="hero-title" className="hero__title">
          {hero.headline.map((text, i) => (
            <Fragment key={i}>
            {i > 0 && ' '}
            <span className="hero__line">
              {i === hero.headline.length - 1 ? (
                <em>
                  <SplitWords text={text} play={ready} delay={0.05 + i * 0.09} stagger={0.05} />
                </em>
              ) : (
                <SplitWords text={text} play={ready} delay={0.05 + i * 0.09} stagger={0.05} />
              )}
            </span>
            </Fragment>
          ))}
        </h1>

        {/* Maior bloco de texto: opaco desde o início. */}
        <p className="hero__intro">{hero.intro}</p>

        <motion.div className="hero__actions" {...enter(2)}>
          <a className="button button--primary" href="#contato">
            Entrar em contato
            <ArrowRight />
          </a>
          <a className="text-link hero__more" href="#sobre">
            Conhecer minha trajetória
          </a>
        </motion.div>

        <motion.dl className="hero__facts" {...enter(3)}>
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

      {!profile.portrait.src && (
        <p className="hero__caption">
          <mark className="ph">Foto ilustrativa gerada — substituir pelo retrato profissional</mark>
        </p>
      )}
    </section>
  );
}
