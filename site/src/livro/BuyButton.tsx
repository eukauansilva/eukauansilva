import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { MouseEvent, PointerEvent } from 'react';
import { livro } from '../content/livro';
import { useMedia } from '../lib/useMedia';
import { ease } from '../motion/tokens';

/**
 * Botão de compra do livro.
 * - Movimento (skill emil-design-eng): varredura de cor no hover, seta que desliza dentro do
 *   círculo, leve efeito magnético com mola (só mouse/trackpad), afunda ao clicar,
 *   uma única entrada ao aparecer. Nada de brilho piscando em loop.
 * - Só é um link de compra de verdade quando `livro.hotmartUrl` está preenchido.
 *   Sem link: mesmo visual, mas indisponível (aria-disabled) e com aviso na versão de desenvolvimento.
 */
export function BuyButton({
  label = 'Quero ler o livro',
  variant = 'primary',
  size = 'lg',
  onMount = false,
  toOffer = false,
}: {
  label?: string;
  variant?: 'primary' | 'light';
  size?: 'lg' | 'md';
  /** true: entra ao carregar (botão do topo); false: entra ao aparecer na tela. */
  onMount?: boolean;
  /** true: em vez de ir à Hotmart, rola até a seção de oferta (#oferta), com valor e benefícios. */
  toOffer?: boolean;
}) {
  const reduce = useReducedMotion();
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const magnetic = fine && !reduce;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 220, damping: 18, mass: 0.5 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const url = toOffer ? '#oferta' : livro.hotmartUrl;
  const linkProps = toOffer
    ? { href: '#oferta' }
    : url
    ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
    : {
        role: 'link',
        'aria-disabled': true,
        tabIndex: 0,
        onClick: (e: MouseEvent) => e.preventDefault(),
      };

  return (
    <div className="buybtn-wrap">
      <motion.a
        className={`buybtn buybtn--${variant} buybtn--${size}`}
        {...linkProps}
        style={magnetic ? { x, y } : undefined}
        onPointerMove={magnetic ? onMove : undefined}
        onPointerLeave={magnetic ? onLeave : undefined}
        initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
        animate={reduce || !onMount ? undefined : { opacity: 1, y: 0, scale: 1 }}
        whileInView={reduce || onMount ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: ease.out, delay: onMount ? 0.5 : 0 }}
      >
        <span className="buybtn__fill" aria-hidden="true" />
        <span className="buybtn__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5Z" />
            <path d="M12 6v13.5" />
          </svg>
        </span>
        <span className="buybtn__label">{label}</span>
        <span className={`buybtn__arrow${toOffer ? ' buybtn__arrow--down' : ''}`} aria-hidden="true">
          <span className="buybtn__arrow-track">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </span>
        {toOffer && <span className="visually-hidden"> (vai para o valor e os benefícios)</span>}
        {url && !toOffer && <span className="visually-hidden"> (abre a página de compra da Hotmart em nova aba)</span>}
        {!url && <span className="visually-hidden"> (indisponível: link de compra ainda não configurado)</span>}
      </motion.a>
      {!url && __HAS_PLACEHOLDERS__ && (
        <p className="buybtn__note">
          <mark className="ph">Link da Hotmart a configurar — o botão ainda não leva à compra</mark>
        </p>
      )}
    </div>
  );
}
