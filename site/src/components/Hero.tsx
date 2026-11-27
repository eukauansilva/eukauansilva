import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { hero, photos, profile } from '../content/site';
import { Tx } from '../lib/text';
import { useMedia } from '../lib/useMedia';
import { useIntroDone } from '../motion/Intro';
import { SplitWords } from '../motion/SplitText';
import { ease } from '../motion/tokens';
import { ArrowRight } from './Icons';

/**
 * Topo editorial. No desktop é uma cena fixada: ao rolar, a foto sai da coluna em arco
 * e se expande até a tela inteira (momento de assinatura), enquanto o texto recua.
 * Celular e "reduzir movimento": a mesma composição, estática.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const desktop = useMedia('(min-width: 900px)');
  const scene = desktop && !reduce;
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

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
    <section id="inicio" ref={ref} className={`hero${scene ? ' hero--scene' : ''}`} aria-labelledby="hero-title">
      <div className="hero__stage">
        {scene ? <ScenePhoto progress={scrollYProgress} src={img.src} alt={img.alt} /> : <StaticPhoto src={img.src} alt={img.alt} />}

        <HeroCopy progress={scrollYProgress} scene={scene}>
          <motion.p className="hero__kicker" {...enter(0)}>
            <Tx>{profile.role}</Tx>
            <span aria-hidden="true"> — </span>
            <Tx>{profile.crp}</Tx>
          </motion.p>

          <h1 id="hero-title" className="hero__title">
            {hero.headline.map((text, i) => (
              <span className={`hero__line hero__line--${i}`} key={i}>
                {i === hero.headline.length - 1 ? (
                  <em>
                    <SplitWords text={text} play={ready} delay={0.05 + i * 0.09} stagger={0.05} />
                  </em>
                ) : (
                  <SplitWords text={text} play={ready} delay={0.05 + i * 0.09} stagger={0.05} />
                )}
              </span>
            ))}
          </h1>

          <div className="hero__bottom">
            {/* Maior bloco de texto (candidato a LCP): opaco desde o início. */}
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
          </div>
        </HeroCopy>

        {!profile.portrait.src && (
          <p className="hero__caption">
            <mark className="ph">Foto ilustrativa gerada — substituir pelo retrato profissional</mark>
          </p>
        )}
      </div>
    </section>
  );
}

function HeroCopy({ progress, scene, children }: { progress: MotionValue<number>; scene: boolean; children: React.ReactNode }) {
  const y = useTransform(progress, [0, 0.45], [0, scene ? -60 : 0]);
  const opacity = useTransform(progress, [0.04, 0.3], [1, scene ? 0 : 1]);
  return (
    <motion.div className="hero__copy" style={scene ? { y, opacity } : undefined}>
      {children}
    </motion.div>
  );
}

/** Retângulo da coluna da foto no início da cena (frações da tela). */
const COLUMN = { left: 0.6, right: 0.025, top: 0.13, bottom: 0.05 };
const PHOTO_RATIO = 1088 / 1456; // largura / altura da foto

function useViewport() {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return vp;
}

/**
 * A foto inteira começa no tamanho da coluna em arco (à direita) e cresce até cobrir a tela.
 * O recorte (clip-path) acompanha a mesma geometria. Só transform e clip-path: nada de layout.
 */
function ScenePhoto({ progress, src, alt }: { progress: MotionValue<number>; src: string; alt: string }) {
  const { w, h } = useViewport();
  // tamanho da foto quando cobre a tela inteira
  const coverW = Math.max(w, h * PHOTO_RATIO);
  const coverH = coverW / PHOTO_RATIO;
  // coluna inicial
  const colL = w * COLUMN.left;
  const colR = w * (1 - COLUMN.right);
  const colT = h * COLUMN.top;
  const colB = h * (1 - COLUMN.bottom);
  const colW = colR - colL;
  const colH = colB - colT;
  const s0 = Math.max(colW / coverW, colH / coverH);
  const dx0 = (colL + colR) / 2 - w / 2;
  const dy0 = (colT + colB) / 2 - h / 2;

  const v = useTransform(progress, [0.05, 0.85], [0, 1], { ease: (t) => t * t * (3 - 2 * t) });
  const scale = useTransform(v, (t) => s0 + (1 - s0) * t);
  const x = useTransform(v, (t) => dx0 * (1 - t));
  const y = useTransform(v, (t) => dy0 * (1 - t));
  const clipPath = useTransform(v, (t) => {
    const k = 1 - t;
    const r = (colW / 2) * k;
    return `inset(${colT * k}px ${(w - colR) * k}px ${(h - colB) * k}px ${colL * k}px round ${r}px ${r}px ${6 * k}px ${6 * k}px)`;
  });
  const shade = useTransform(v, [0.7, 1], [0, 0.16]);

  return (
    <motion.div className="hero__photo hero__photo--scene" style={{ clipPath }}>
      <motion.img
        src={src}
        alt={alt}
        width={1088}
        height={1456}
        fetchPriority="high"
        style={{ width: coverW, height: coverH, left: (w - coverW) / 2, top: (h - coverH) / 2, x, y, scale }}
      />
      <motion.div className="hero__shade" style={{ opacity: shade }} aria-hidden="true" />
    </motion.div>
  );
}

function StaticPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="hero__photo hero__photo--static">
      <img src={src} alt={alt} width={1088} height={1456} fetchPriority="high" />
    </figure>
  );
}
