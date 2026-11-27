import { motion, useReducedMotion } from 'motion/react';
import { projects } from '../content/site';
import { Tx, plain } from '../lib/text';
import { Reveal, RevealItem } from '../motion/Reveal';
import { transition } from '../motion/tokens';
import { ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

/**
 * Portfólio editorial: o primeiro projeto ganha destaque com composição visual;
 * os demais formam um índice numerado. Funciona com 1 ou muitos projetos.
 */
export function Projects() {
  const [featured, ...rest] = projects;
  const reduce = useReducedMotion();

  return (
    <section id="projetos" className="section projects" aria-labelledby="projetos-title">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Projetos"
          id="projetos-title"
          title="Iniciativas, publicações e trabalhos em andamento"
          className="section-heading--wide"
        />

        {featured && (
          <Reveal className="project-feature">
            <article className="project-feature__inner">
              <div className="project-feature__visual" aria-hidden="true">
                <ProjectArt />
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
                <motion.article
                  className="project-row__inner"
                  whileHover={reduce ? undefined : { x: 6 }}
                  transition={transition.feedback}
                >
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
                </motion.article>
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

function ProjectArt() {
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice">
      <rect width="480" height="360" fill="var(--paper-deep)" />
      <circle cx="330" cy="140" r="96" fill="var(--sand)" />
      <rect x="70" y="190" width="170" height="120" rx="85" fill="var(--accent-soft)" />
      <path d="M40 120 H 260" stroke="var(--ink)" strokeWidth="1" />
      <path d="M40 140 H 200" stroke="var(--ink)" strokeWidth="1" opacity=".5" />
      <path d="M300 300 C 340 260, 380 280, 440 240" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
    </svg>
  );
}
