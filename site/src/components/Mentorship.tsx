import { mentorship } from '../content/site';
import { useContactIntent } from '../lib/contactIntent';
import { Tx } from '../lib/text';
import { Reveal, RevealItem } from '../motion/Reveal';
import { ArrowRight } from './Icons';
import { SectionHeading } from './SectionHeading';

export function Mentorship() {
  const { setSubject } = useContactIntent();

  return (
    <section id="mentoria" className="section mentorship" aria-labelledby="mentoria-title">
      <div className="container mentorship__grid">
        <div className="mentorship__intro">
          <SectionHeading
            index="03"
            eyebrow="Mentoria"
            id="mentoria-title"
            title={<Tx>{mentorship.name}</Tx>}
            lead={<Tx>{mentorship.intro}</Tx>}
          />
          <Reveal>
            <p className="mentorship__note">
              <Tx>{mentorship.disclaimer}</Tx>
            </p>
            <a className="button button--light" href="#contato" onClick={() => setSubject('mentoria')}>
              Solicitar informações
              <ArrowRight />
            </a>
          </Reveal>
        </div>

        <Reveal as="dl" group className="mentorship__list">
          {mentorship.items.map((item, i) => (
            <RevealItem key={item.title} className="mentorship__item">
              <dt>
                <span className="mentorship__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.title}
              </dt>
              <dd>
                <Tx>{item.text}</Tx>
              </dd>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
