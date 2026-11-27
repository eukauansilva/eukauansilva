import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '../content/site';
import { Tx } from '../lib/text';
import { useActiveSection } from '../lib/useActiveSection';
import { duration, ease, stagger, transition } from '../motion/tokens';

const ids = nav.map((n) => n.id);

/** Rola até a seção depois que o menu fecha (rolagem liberada) e leva o foco para ela. */
function goTo(id: string) {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('tabindex', '-1');
    el.scrollIntoView({ block: 'start' });
    el.focus({ preventScroll: true });
    try {
      history.replaceState(null, '', `#${id}`);
    } catch {
      /* ambientes isolados (iframe sandbox) podem bloquear o histórico */
    }
  });
}

export function Header() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Menu móvel: fecha com Esc, mantém o foco dentro do painel e trava a rolagem do fundo.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const first = menuRef.current?.querySelector<HTMLElement>('a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = [buttonRef.current, ...menuRef.current.querySelectorAll<HTMLElement>('a')].filter(
          Boolean,
        ) as HTMLElement[];
        const i = focusables.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? i - 1 : i + 1;
        if (next < 0 || next >= focusables.length) {
          e.preventDefault();
          focusables[(next + focusables.length) % focusables.length].focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Fecha o menu ao voltar para desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={`site-header${scrolled || open ? ' is-solid' : ''}`}>
      <div className="site-header__inner container">
        <a className="brand" href="#inicio">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <path d="M9 25V14a7 7 0 0 1 14 0v11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="16" cy="19" r="1.8" fill="var(--accent)" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">
              <Tx>{profile.name}</Tx>
            </span>
            <span className="brand__role">
              <Tx>{profile.role}</Tx> · <Tx>{profile.crp}</Tx>
            </span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Navegação principal">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined}>
                  {item.label}
                  {active === item.id && (
                    <motion.span
                      className="nav-desktop__indicator"
                      layoutId="nav-indicator"
                      transition={reduce ? { duration: 0 } : transition.state}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-button__label">{open ? 'Fechar' : 'Menu'}</span>
          <span className={`menu-button__icon${open ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            ref={menuRef}
            className="nav-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.fast, ease: ease.out }}
          >
            <nav aria-label="Navegação principal (móvel)">
              <motion.ol
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: 0.05 } } }}
              >
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: reduce ? 0 : 12 },
                      visible: { opacity: 1, y: 0, transition: transition.enter },
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      aria-current={active === item.id ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        goTo(item.id);
                      }}
                    >
                      <span className="nav-mobile__index" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
