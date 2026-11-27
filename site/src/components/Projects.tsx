import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { projects, type Project } from '../content/site';
import { useMedia } from '../lib/useMedia';
import { useLenis } from '../motion/SmoothScroll';
import { Tx, plain } from '../lib/text';
import { Reveal, RevealItem } from '../motion/Reveal';
import { ease } from '../motion/tokens';
import { ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Desktop: sequência fixada na tela (como a da referência) — a rolagem troca de projeto,
 * com contador "01 / 03". Celular, "reduzir movimento" ou um único projeto: lista editorial.
 */
export function Projects() {
  const reduce = useReducedMotion();
  const desktop = useMedia('(min-width: 900px)');
  return desktop && !reduce && projects.length > 1 ? <ProjectsPinned /> : <ProjectsList />;
}

const heading = (
  <SectionHeading
    index="02"
    eyebrow="Projetos"
    id="projetos-title"
    title="Iniciativas, publicações e trabalhos em andamento"
    className="section-heading--wide"
  />
);

function ProjectsPinned() {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const n = projects.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(n - 1, Math.floor(p * n))));

  // Se o foco do teclado cair em um projeto que não está à vista, rola até ele.
  const focusProject = (i: number) => {
    const el = ref.current;
    if (!el || i === active) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const step = (el.offsetHeight - window.innerHeight) / n;
    const y = top + step * i + step / 2;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y });
  };

  return (
    <section id="projetos" className="section projects projects--pinned" aria-labelledby="projetos-title">
      <div className="container">{heading}</div>
      <div ref={ref} className="pin" style={{ height: `${n * 100}vh` }}>
        <div className="pin__sticky">
          <div className="container pin__grid">
            <div className="pin__visual" aria-hidden="true">
              {projects.map((_, i) => (
                <motion.div
                  key={i}
                  className="pin__art"
                  initial={false}
                  animate={i === active ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
                  transition={{ duration: 0.9, ease: ease.out }}
                >
                  <ProjectArt i={i} />
                </motion.div>
              ))}
            </div>

            <div className="pin__text">
              <p className="pin__counter" aria-hidden="true">
                <span className="pin__current">
                  <motion.span key={active} initial={{ y: '100%' }} animate={{ y: '0%' }} transition={{ duration: 0.5, ease: ease.out }}>
                    {String(active + 1).padStart(2, '0')}
                  </motion.span>
                </span>
                <span className="pin__total"> / {String(n).padStart(2, '0')}</span>
              </p>
              <ol className="pin__stack">
                {projects.map((p, i) => (
                  <motion.li
                    key={i}
                    className="pin__item"
                    initial={false}
                    animate={
                      i === active
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 0, y: i < active ? -28 : 28, filter: 'blur(8px)' }
                    }
                    transition={{ duration: 0.7, ease: ease.out }}
                    style={{ pointerEvents: i === active ? 'auto' : 'none' }}
                    onFocus={() => focusProject(i)}
                  >
                    <ProjectText p={p} />
                  </motion.li>
                ))}
              </ol>
              <div className="pin__ticks" aria-hidden="true">
                {projects.map((_, i) => (
                  <span key={i} className={i === active ? 'is-active' : undefined} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectText({ p }: { p: Project }) {
  return (
    <article>
      <p className="meta">
        <Tx>{p.kind}</Tx> · <Tx>{p.year}</Tx> · <Tx>{p.status}</Tx>
      </p>
      <h3 className="pin__title">
        <Tx>{p.title}</Tx>
      </h3>
      <p className="pin__desc">
        <Tx>{p.description}</Tx>
      </p>
      <ProjectLink href={p.href} title={p.title} />
    </article>
  );
}

function ProjectsList() {
  const [featured, ...rest] = projects;

  return (
    <section id="projetos" className="section projects" aria-labelledby="projetos-title">
      <div className="container">
        {heading}

        {featured && (
          <Reveal className="project-feature">
            <article className="project-feature__inner">
              <div className="project-feature__visual" aria-hidden="true">
                <ProjectArt i={0} />
                <span className="project-feature__number">01</span>
              </div>
              <div className="project-feature__text">
                <p className="meta">
                  <Tx>{featured.kind}</Tx> · <Tx>{featured.year}</Tx> · <Tx>{featured.status}</Tx>
                </p>
                <h3 className="project-feature__title">
                  <Tx>{featured.title}</Tx>
                </h3>
                <p>
                  <Tx>{featured.description}</Tx>
                </p>
                <ProjectLink href={featured.href} title={featured.title} />
              </div>
            </article>
          </Reveal>
        )}

        {rest.length > 0 && (
          <Reveal as="ol" group className="project-index" >
            {rest.map((p, i) => (
              <RevealItem as="li" key={i} className="project-row">
                <article className="project-row__inner">
                  <span className="project-row__number" aria-hidden="true">
                    {String(i + 2).padStart(2, '0')}
                  </span>
                  <div className="project-row__main">
                    <h3 className="project-row__title">
                      <Tx>{p.title}</Tx>
                    </h3>
                    <p className="project-row__desc">
                      <Tx>{p.description}</Tx>
                    </p>
                  </div>
                  <p className="meta project-row__meta">
                    <Tx>{p.kind}</Tx>
                    <br />
                    <Tx>{p.year}</Tx> · <Tx>{p.status}</Tx>
                  </p>
                  <ProjectLink href={p.href} title={p.title} compact />
                </article>
              </RevealItem>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ProjectLink({ href, title, compact }: { href: string; title: string; compact?: boolean }) {
  // Projetos sem página própria simplesmente não exibem link.
  if (!href) return null;
  return (
    <a
      className={`text-link${compact ? ' project-row__link' : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Saiba mais sobre ${plain(title)} (abre em nova aba)`}
    >
      Saiba mais
      <ArrowUpRight size={16} />
    </a>
  );
}

/** Composição abstrata provisória (substituir por imagens reais dos projetos). Varia por índice. */
const palettes = [
  ['var(--paper-deep)', 'var(--sand)', 'var(--accent-soft)'],
  ['var(--accent-soft)', 'var(--paper)', 'var(--sand)'],
  ['var(--sand)', 'var(--paper-deep)', 'var(--accent-soft)'],
];

function ProjectArt({ i }: { i: number }) {
  const [bg, a, b] = palettes[i % palettes.length];
  const flip = i % 2 === 1;
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice">
      <rect width="480" height="360" fill={bg} />
      <circle cx={flip ? 150 : 330} cy={140 + i * 12} r={96 - i * 8} fill={a} />
      <rect x={flip ? 260 : 70} y="190" width="170" height="120" rx="85" fill={b} />
      <path d="M40 120 H 260" stroke="var(--ink)" strokeWidth="1" transform={flip ? 'translate(180 0)' : undefined} />
      <path d="M40 140 H 200" stroke="var(--ink)" strokeWidth="1" opacity=".5" transform={flip ? 'translate(240 0)' : undefined} />
      <path d="M300 300 C 340 260, 380 280, 440 240" fill="none" stroke="var(--accent)" strokeWidth="1.2" transform={flip ? 'translate(-260 0)' : undefined} />
    </svg>
  );
}
