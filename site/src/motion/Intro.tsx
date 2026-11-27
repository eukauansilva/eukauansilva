import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Fragment, createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ease } from './tokens';
import { useLenis } from './SmoothScroll';

const IntroContext = createContext(true);
/** true quando a abertura terminou (ou não foi exibida). */
export const useIntroDone = () => useContext(IntroContext);

const KEY = 'intro-vista';
const TOTAL_MS = 1600;

function shouldPlay() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

/**
 * Abertura curta, como a da referência: a frase surge letra a letra saindo do desfoque
 * enquanto uma linha de progresso corre; depois a cortina sobe e revela o topo.
 * - Toca uma vez por sessão, dura menos de 2 s e pode ser pulada (clique, tecla ou rolagem).
 * - Não aparece com "reduzir movimento".
 * - O conteúdo da página é renderizado por baixo desde o início.
 */
export function Intro({ text, children }: { text: string; children: ReactNode }) {
  const [playing, setPlaying] = useState(shouldPlay);
  const [done, setDone] = useState(false);
  const lenis = useLenis();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* armazenamento indisponível: a abertura apenas toca de novo */
    }
    const t = window.setTimeout(() => setPlaying(false), TOTAL_MS);
    const skip = () => setPlaying(false);
    window.addEventListener('keydown', skip);
    window.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('touchstart', skip, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
    };
  }, [playing]);

  // Sem abertura: a entrada do topo espera as fontes (no máx. 800 ms) para que a troca
  // de fonte aconteça com as palavras ainda ocultas — evita deslocamento de layout (CLS).
  useEffect(() => {
    if (done || playing) return;
    let cancelled = false;
    const go = () => !cancelled && setDone(true);
    const t = window.setTimeout(go, 800);
    document.fonts?.ready.then(go, go);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [done, playing]);

  useEffect(() => {
    if (playing) lenis?.stop();
    else lenis?.start();
  }, [playing, lenis]);

  const words = text.split(' ');
  const offsets = words.map((_, w) => words.slice(0, w).join(' ').length + (w ? 1 : 0));
  const step = Math.min(0.025, 0.5 / Math.max(text.length - 1, 1));

  return (
    <IntroContext.Provider value={done}>
      {children}
      <AnimatePresence>
        {playing && !reduce && (
          <motion.div
            className="intro"
            aria-hidden="true"
            onClick={() => setPlaying(false)}
            initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.8, ease: ease.inOut } }}
          >
            <motion.p className="intro__text" exit={{ opacity: 0, filter: 'blur(8px)', transition: { duration: 0.35 } }}>
              {words.map((word, w) => (
                <Fragment key={w}>
                  {/* cada palavra é um bloco inteiro: a quebra de linha nunca corta uma palavra */}
                  <span className="intro__word">
                    {[...word].map((c, k) => (
                      <motion.span
                        key={k}
                        initial={{ opacity: 0, filter: 'blur(8px)', y: '0.4em' }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        transition={{ duration: 0.6, ease: ease.out, delay: 0.15 + (offsets[w] + k) * step }}
                      >
                        {c}
                      </motion.span>
                    ))}
                  </span>
                  {w < words.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </motion.p>
            <div className="intro__bar">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: TOTAL_MS / 1000 - 0.2, ease: ease.inOut }}
              />
            </div>
            <p className="intro__skip">Clique ou role para entrar</p>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
