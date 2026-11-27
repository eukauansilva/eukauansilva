import { about } from '../content/site';
import { Tx, hasPlaceholder, plain } from '../lib/text';
import { ScrollFill } from '../motion/SplitText';
import { Reveal, RevealItem } from '../motion/Reveal';
import { ArrowUpRight, Globe } from './Icons';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="sobre" className="section about" aria-labelledby="sobre-title">
      {/* Frase-síntese que "acende" palavra por palavra com a rolagem. */}
      <div className="container statement">
        <ScrollFill
          as="blockquote"
          text={plain(about.quote)}
          className={`statement__text${hasPlaceholder(about.quote) ? ' statement__text--ph' : ''}`}
        />
      </div>

      <div className="container about__grid">
        <div className="about__aside">
          <SectionHeading index="01" eyebrow="Sobre mim" id="sobre-title" title="Trajetória, formação e forma de trabalhar" />
        </div>

        <div className="about__body">
          <Reveal className="prose">
            {about.paragraphs.map((p, i) => (
              <p key={i}>
                <Tx>{p}</Tx>
              </p>
            ))}
          </Reveal>

          <Reveal as="dl" group className="credentials">
            {about.credentials.map((c) => (
              <RevealItem key={c.label} className="credentials__row">
                <dt>{c.label}</dt>
                <dd>
                  <Tx>{c.value}</Tx>
                </dd>
              </RevealItem>
            ))}
            <RevealItem className="credentials__row">
              <dt>Áreas de atuação</dt>
              <dd>
                <ul className="tags">
                  {about.areas.map((a) => (
                    <li key={a}>
                      <Tx>{a}</Tx>
                    </li>
                  ))}
                </ul>
              </dd>
            </RevealItem>
          </Reveal>

          {about.links.length > 0 ? (
            <ul className="inline-links">
              {about.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                    <ArrowUpRight size={16} />
                    <span className="visually-hidden"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            __HAS_PLACEHOLDERS__ && <p className="muted small">
              <Tx>[[Links profissionais — ex.: Currículo Lattes, LinkedIn — a confirmar]]</Tx>
            </p>
          )}

          <Reveal className="availability">
            <h3 className="availability__title">
              <Globe />
              Onde atendo
            </h3>
            <div className="availability__grid">
              {about.availability.map((a) => (
                <div key={a.title}>
                  <h4>{a.title}</h4>
                  <p>
                    <Tx>{a.text}</Tx>
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
