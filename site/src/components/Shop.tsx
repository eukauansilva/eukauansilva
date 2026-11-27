import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { books, shop, type Book } from '../content/books';
import { Tx, plain } from '../lib/text';
import { Reveal } from '../motion/Reveal';
import { ease, duration, stagger, transition } from '../motion/tokens';
import { BookCover } from './BookCover';
import { ArrowUpRight } from './Icons';
import { SectionHeading } from './SectionHeading';

const tabs = [
  { id: 'authored', label: 'Livros autorais', hint: 'Escritos por mim' },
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
                      transition={reduce ? { duration: 0 } : transition.state}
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

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            tabIndex={0}
            className="shelf-panel"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : stagger } },
              exit: { opacity: 0, transition: { duration: duration.fast } },
            }}
          >
            <ul className={`shelf shelf--${tab}`}>
            {list.map((book) => (
              <motion.li
                key={book.id}
                className="shelf__item"
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : 14 },
                  visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
                }}
              >
                <BookCard book={book} />
              </motion.li>
            ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <Reveal className="shop__notes">
          <p>{shop.disclosure}</p>
          <p>
            <Tx>{shop.affiliateNote}</Tx>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function BookCard({ book }: { book: Book }) {
  const reduce = useReducedMotion();
  const meta = [book.publisher, book.year].filter(Boolean) as string[];

  return (
    <article className="book">
      <motion.div
        className="book__cover-wrap"
        whileHover={reduce ? undefined : { y: -6, rotate: -0.6 }}
        transition={transition.feedback}
      >
        <BookCover book={book} />
      </motion.div>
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
            __HAS_PLACEHOLDERS__ && <p className="muted small">
              <Tx>[[Link de compra a confirmar]]</Tx>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
