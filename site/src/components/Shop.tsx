import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { useMedia } from '../lib/useMedia';
import { books, shop, type Book } from '../content/books';
import { Tx, plain } from '../lib/text';
import { Reveal } from '../motion/Reveal';
import { transition } from '../motion/tokens';
import { BookCover } from './BookCover';
import { ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

const tabs = [
  { id: 'authored', label: 'Livro autoral', hint: 'Escrito por mim' },
  { id: 'recommended', label: 'Recomendados', hint: 'De outras autoras e autores' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function Shop() {
  const [tab, setTab] = useState<TabId>('authored');
  const reduce = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = books.filter((b) => b.category === tab);

  // Navegação por setas entre as abas (padrão WAI-ARIA Tabs).
  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="loja" className="section shop" aria-labelledby="loja-title">
      <div className="container">
        <div className="shop__head">
          <SectionHeading index="05" eyebrow="Loja" id="loja-title" title="Estante" lead={shop.intro} />

          <Reveal>
            <div className="tabs" role="tablist" aria-label="Categorias de livros">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="tabs__tab"
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="tab-pill"
                      className="tabs__pill"
                      transition={reduce ? { duration: 0 } : transition.ui}
                      aria-hidden="true"
                    />
                  )}
                  <span className="tabs__label">{t.label}</span>
                  <span className="tabs__hint">{t.hint}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Troca de aba quase instantânea (também acionada pelo teclado): só um crossfade curto. */}
        <motion.div
          key={tab}
          id={`panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          className="shelf-panel"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
          <ul className={`shelf shelf--${tab}`}>
            {list.map((book) => (
              <li key={book.id} className="shelf__item">
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="shop__notes">
          <p>{shop.disclosure}</p>
          <p>
            <Tx>{shop.affiliateNote}</Tx>
          </p>
        </div>
      </div>
    </section>
  );
}

function BookCard({ book }: { book: Book }) {
  const reduce = useReducedMotion();
  const meta = [book.publisher, book.year].filter(Boolean) as string[];

  return (
    <article className="book">
      <TiltCover reduce={!!reduce}>
        <BookCover book={book} />
      </TiltCover>
      <div className="book__body">
        <p className={`badge badge--${book.category}`}>{book.category === 'authored' ? 'Autoral' : 'Recomendado'}</p>
        <h3 className="book__title">
          <Tx>{book.title}</Tx>
        </h3>
        <p className="book__author">
          <Tx>{book.author}</Tx>
        </p>
        <p className="book__desc">
          <Tx>{book.description}</Tx>
        </p>
        {meta.length > 0 && (
          <p className="meta">
            {meta.map((m, i) => (
              <span key={i}>
                {i > 0 && ' · '}
                <Tx>{m}</Tx>
              </span>
            ))}
          </p>
        )}
        {book.price && <p className="book__price">{book.price}</p>}
        <div className="book__actions">
          {book.page && (
            <a className="button button--small" href={book.page}>
              Conhecer o livro
              <ArrowUpRight size={15} />
            </a>
          )}
          {book.stores.length > 0 ? (
            book.stores.map((s) => (
              <a
                key={s.href}
                className="button button--small"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Comprar ${plain(book.title)} em ${s.label} (abre em nova aba)`}
              >
                Comprar em {s.label}
                <ArrowUpRight size={15} />
              </a>
            ))
          ) : (
            (__HAS_PLACEHOLDERS__ || book.storeHint) && <p className="muted small">
              <Tx>{book.storeHint ?? '[[Link de compra a confirmar]]'}</Tx>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Capa que se inclina levemente na direção do ponteiro, com mola (decorativo).
 * Só com mouse/trackpad: em toque e com "reduzir movimento" fica parada.
 */
function TiltCover({ children, reduce }: { children: ReactNode; reduce: boolean }) {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const active = fine && !reduce;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);
  const lift = useSpring(0, spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    lift.set(0);
  };

  return (
    <div
      className="book__stage"
      onPointerMove={active ? onMove : undefined}
      onPointerEnter={active ? () => lift.set(-8) : undefined}
      onPointerLeave={active ? onLeave : undefined}
    >
      <motion.div className="book__cover-wrap" style={active ? { rotateX, rotateY, y: lift } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
