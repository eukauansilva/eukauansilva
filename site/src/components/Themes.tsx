import { themes } from '../content/site';
import { useContactIntent } from '../lib/contactIntent';
import { Reveal } from '../motion/Reveal';
import { ArrowRight, ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

/** Áreas de atuação: temas trabalhados na terapia individual. */
export function Themes() {
  const { setSubject } = useContactIntent();

  return (
    <section id="atuacao" className="section themes" aria-labelledby="atuacao-title">
      <div className="container">
        <SectionHeading eyebrow="Áreas de atuação" id="atuacao-title" title={themes.title} lead={themes.intro} />

        <Reveal className="themes__featured">
          <h3 className="themes__featured-title">{themes.featured.title}</h3>
          <div>
            <p className="themes__detail">{themes.featured.detail}</p>
            <p className="themes__text">{themes.featured.text}</p>
            <a className="text-link themes__link" href={themes.featured.link.href}>
              {themes.featured.link.label}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>

        <Reveal as="ul" className="themes__list">
          {themes.items.map((item, i) => (
            <li key={item.title} className="themes__item">
              <span className="themes__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="themes__title">{item.title}</h3>
              {item.detail && <p className="themes__detail">{item.detail}</p>}
              <p className="themes__text">{item.text}</p>
            </li>
          ))}
        </Reveal>

        <Reveal className="themes__foot">
          <a className="button" href="#contato" onClick={() => setSubject('atendimento')}>
            Agendar uma conversa
            <ArrowRight />
          </a>
          <p className="themes__note">{themes.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
