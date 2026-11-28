import { about, services } from '../content/site';
import { Tx, hasPlaceholder, plain } from '../lib/text';
import { Reveal } from '../motion/Reveal';
import { ScrollFill } from '../motion/SplitText';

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
          <PortraitFrame />
        </div>

        <div className="about__body">
          <div className="prose">
            {about.paragraphs.map((p, i) => (
              <p key={i}>
                <Tx>{p}</Tx>
              </p>
            ))}
          </div>

          <section className="services" aria-labelledby="servicos-title">
            <h3 id="servicos-title" className="services__title">
              Com o que trabalho
            </h3>
            <ol className="services__list">
              {services.map((sv, i) => (
                <li key={sv.title} className="services__item">
                  <span className="services__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4>{sv.title}</h4>
                    <p>{sv.text}</p>
                  </div>
                  <a className="text-link services__link" href={sv.href}>
                    {sv.cta}
                    <ArrowUpRight size={15} />
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <dl className="credentials">
            {about.credentials.map((c) => (
              <div key={c.label} className="credentials__row">
                <dt>{c.label}</dt>
                <dd>
                  <Tx>{c.value}</Tx>
                </dd>
              </div>
            ))}
            <div className="credentials__row">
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
            </div>
          </dl>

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

          <div className="availability">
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
          </div>
        </div>
      </div>
    </section>
  );
}

/** Quadro do retrato da profissional. Sem foto, mostra um espaço reservado (nunca uma pessoa gerada). */
function PortraitFrame() {
  const { src, alt } = about.photo;
  return (
    <Reveal className="about__portrait">
      <figure className={`portrait${src ? '' : ' portrait--empty'}`}>
        {src ? (
          <img src={src} alt={plain(alt)} width={900} height={1125} loading="lazy" decoding="async" />
        ) : (
          <div className="portrait__placeholder">
            <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
              <circle cx="24" cy="18" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M9 41c2.5-8 8.4-12 15-12s12.5 4 15 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <p>
              <mark className="ph">Foto da profissional</mark>
            </p>
            <p className="portrait__hint">Retrato vertical (4:5), a ser enviado</p>
          </div>
        )}
      </figure>
    </Reveal>
  );
}
