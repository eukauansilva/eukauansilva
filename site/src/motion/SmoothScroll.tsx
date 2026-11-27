import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Rola até um alvo e move o foco para ele (acessibilidade: o leitor de tela acompanha). */
export function scrollToTarget(lenis: Lenis | null, target: HTMLElement) {
  const focus = () => {
    if (!target.matches('a, button, input, select, textarea, [tabindex]')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  // o Lenis já respeita o scroll-padding-top do <html> (altura do cabeçalho)
  if (lenis) lenis.scrollTo(target, { onComplete: focus });
  else {
    target.scrollIntoView({ block: 'start' });
    focus();
  }
  try {
    history.replaceState(null, '', `#${target.id}`);
  } catch {
    /* histórico indisponível em iframes isolados */
  }
}

/**
 * Rolagem suave com inércia (Lenis), no ritmo da referência (lerp 0.09).
 * - Toque continua nativo (syncTouch desligado); só a roda do mouse/trackpad é suavizada.
 * - Desligada com "reduzir movimento".
 * - Links internos (#secao) rolam suavemente e levam o foco ao destino.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    const instance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
      prevent: (node) => node.id === 'menu-mobile' || node.tagName === 'TEXTAREA',
    });
    setLenis(instance);
    const onChange = () => {
      if (reduce.matches) {
        instance.destroy();
        setLenis(null);
      }
    };
    reduce.addEventListener('change', onChange);
    return () => {
      reduce.removeEventListener('change', onChange);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Intercepta links #âncora apenas quando o Lenis está ativo.
  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      scrollToTarget(lenis, target);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
