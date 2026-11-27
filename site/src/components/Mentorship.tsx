import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { mentorship } from '../content/site';
import { useContactIntent } from '../lib/contactIntent';
import { Tx } from '../lib/text';
import { Reveal, RevealItem } from '../motion/Reveal';
import { ArrowRight } from './Icons';
import { SteppingPath } from './Illustrations';
import { SectionHeading } from './SectionHeading';

export function Mentorship() {
  const { setSubject } = useContactIntent();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // Painel escuro que se expande até as bordas da tela ao entrar (como o cartão da referência).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 15%'] });
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [28, 0]);
  const clipPath = useTransform(() => `inset(0% ${inset.get()}% 0% ${inset.get()}% round ${radius.get()}px)`);

  return (
    <section id="mentoria" ref={ref} className="section mentorship" aria-labelledby="mentoria-title">
      <motion.div className="mentorship__bg" style={{ clipPath }} aria-hidden="true" />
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
            <div className="mentorship__art">
              <SteppingPath />
            </div>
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
