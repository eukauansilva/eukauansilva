import type { ReactNode } from 'react';
import { Reveal } from '../motion/Reveal';
import { SplitWords } from '../motion/SplitText';

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  id: string;
  lead?: ReactNode;
  className?: string;
};

/** Cabeçalho editorial de seção: numeração, rótulo e título. */
export function SectionHeading({ index, eyebrow, title, id, lead, className = '' }: Props) {
  return (
    <Reveal as="header" className={`section-heading ${className}`}>
      <p className="section-heading__eyebrow">
        <span className="section-heading__index" aria-hidden="true">
          {index}
        </span>
        <span className="section-heading__rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="section-heading__title">
        {typeof title === 'string' ? <SplitWords text={title} /> : title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </Reveal>
  );
}
