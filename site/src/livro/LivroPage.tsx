import { MotionConfig } from 'motion/react';
import { ContentNotice } from '../components/ContentNotice';
import { Footer } from '../components/Footer';
import { ArrowRight, ArrowUpRight, Check } from '../components/Icons';
import { livro } from '../content/livro';
import { about, profile } from '../content/site';
import { Tx, plain } from '../lib/text';
import { Reveal } from '../motion/Reveal';
import { SmoothScroll } from '../motion/SmoothScroll';
import { SplitWords } from '../motion/SplitText';

/** Botão de compra: só existe com link verificado da Hotmart (nada de botão falso). */
function Buy({ variant = 'primary', label = 'Quero ler o livro' }: { variant?: 'primary' | 'light'; label?: string }) {
  if (livro.hotmartUrl) {
    return (
      <a className={`button button--${variant} buy__button`} href={livro.hotmartUrl} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight />
        <span className="visually-hidden"> (abre a página de compra da Hotmart em nova aba)</span>
      </a>
    );
  }
  return (
    <p className="buy__pending">
      <mark className="ph">Botão de compra — aparece quando o link da Hotmart for informado</mark>
    </p>
  );
}

function BuyMeta() {
  return (
    <p className="buy__meta">
      <span>
        <Tx>{livro.price}</Tx>
      </span>
      <span aria-hidden="true">·</span>
      <span>Compra segura pela Hotmart</span>
      <span aria-hidden="true">·</span>
      <span>Garantia de 7 dias</span>
    </p>
  );
}

/** Livro em perspectiva (capa real quando houver; senão, capa tipográfica provisória). */
function Book3D() {
  return (
    <div className="book3d" aria-hidden={!livro.cover.src}>
      <div className="book3d__inner">
        <div className="book3d__spine" />
        {livro.cover.src ? (
          <img className="book3d__front" src={livro.cover.src} alt={livro.cover.alt} />
        ) : (
          <div className="book3d__front book3d__front--generated">
            <span className="book3d__flag">Capa provisória</span>
            <span className="book3d__title">{plain(livro.title)}</span>
            <span className="book3d__author">{plain(profile.name)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function LivroPage() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <ContentNotice />
        {!livro.reviewed && (
          <aside className="content-notice content-notice--review" aria-label="Aviso de revisão da copy">
            <p>
              <strong>Copy a revisar:</strong> os textos de venda foram escritos a partir do tema do livro e precisam ser
              validados com o conteúdo real antes da publicação.
            </p>
          </aside>
        )}

        <header className="site-header is-solid">
          <div className="site-header__inner container">
            <a className="brand" href="./">
              <img className="brand__logo" src="marca/tc-112.webp" alt="" width={124} height={112} />
              <span className="brand__text">
                <span className="brand__name">
                  <Tx>{profile.name}</Tx>
                </span>
                <span className="brand__role">
                  <Tx>{profile.role}</Tx> · <Tx>{profile.crp}</Tx>
                </span>
              </span>
            </a>
            <a className="text-link lp-back" href="./">
              Voltar ao site
            </a>
          </div>
        </header>

        <main id="conteudo" tabIndex={-1} className="lp">
          {/* ---------- Topo ---------- */}
          <section className="lp-hero" aria-labelledby="lp-title">
            <div className="container lp-hero__grid">
              <div className="lp-hero__copy">
                <p className="lp-kicker">Livro de Tatiane Cori, psicóloga</p>
                <h1 id="lp-title" className="lp-hero__title">
                  <Tx>{livro.title}</Tx>
                </h1>
                <p className="lp-hero__subtitle">{livro.subtitle}</p>
                <p className="lp-hero__support">
                  Escrito por uma psicóloga, em linguagem acessível — sem rótulos sensacionalistas e sem promessas
                  milagrosas.
                </p>
                <div className="buy">
                  <Buy />
                  <BuyMeta />
                </div>
              </div>
              <div className="lp-hero__visual">
                <Book3D />
              </div>
            </div>
          </section>

          {/* ---------- Identificação ---------- */}
          <section className="lp-section lp-pains" aria-labelledby="lp-pains-title">
            <div className="container lp-narrow">
              <h2 id="lp-pains-title" className="lp-h2">
                <SplitWords text="Talvez você reconheça alguma destas situações" stagger={0.04} />
              </h2>
              <Reveal as="ul" className="lp-pains__list">
                {livro.pains.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </Reveal>
              <p className="lp-pains__note">{livro.painsNote}</p>
            </div>
          </section>

          {/* ---------- O que o livro oferece ---------- */}
          <section className="lp-section lp-benefits" aria-labelledby="lp-benefits-title">
            <div className="container">
              <h2 id="lp-benefits-title" className="lp-h2 lp-h2--center">
                O que este livro oferece
              </h2>
              <Reveal as="ol" className="lp-benefits__grid">
                {livro.benefits.map((b, i) => (
                  <li key={b.title} className="lp-benefit">
                    <span className="lp-benefit__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </li>
                ))}
              </Reveal>
            </div>
          </section>

          {/* ---------- Sumário e detalhes ---------- */}
          <section className="lp-section lp-inside" aria-labelledby="lp-inside-title">
            <div className="container lp-inside__grid">
              <div>
                <h2 id="lp-inside-title" className="lp-h2">
                  O que você vai encontrar
                </h2>
                <dl className="lp-details">
                  <div>
                    <dt>Formato</dt>
                    <dd>
                      <Tx>{livro.format}</Tx>
                    </dd>
                  </div>
                  <div>
                    <dt>Páginas</dt>
                    <dd>
                      <Tx>{livro.pages}</Tx>
                    </dd>
                  </div>
                </dl>
              </div>
              <ol className="lp-chapters">
                {livro.chapters.map((c, i) => (
                  <li key={i}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <Tx>{c}</Tx>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- Para quem é ---------- */}
          <section className="lp-section lp-fit" aria-labelledby="lp-fit-title">
            <div className="container">
              <h2 id="lp-fit-title" className="lp-h2 lp-h2--center">
                Para quem é este livro
              </h2>
              <div className="lp-fit__grid">
                <div className="lp-fit__col lp-fit__col--yes">
                  <h3>É para você se…</h3>
                  <ul>
                    {livro.forWho.map((t) => (
                      <li key={t}>
                        <Check size={18} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lp-fit__col lp-fit__col--no">
                  <h3>Talvez não seja, se você…</h3>
                  <ul>
                    {livro.notForWho.map((t) => (
                      <li key={t}>
                        <span className="lp-fit__dash" aria-hidden="true">
                          —
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- Autora ---------- */}
          <section className="lp-section lp-author" aria-labelledby="lp-author-title">
            <div className="container lp-author__grid">
              {about.photo.src && (
                <figure className="lp-author__photo">
                  <img src={about.photo.src} alt={plain(about.photo.alt)} width={800} height={1000} loading="lazy" decoding="async" />
                </figure>
              )}
              <div>
                <p className="lp-kicker">Sobre a autora</p>
                <h2 id="lp-author-title" className="lp-h2">
                  <Tx>{profile.name}</Tx>
                </h2>
                <p className="lp-author__role">
                  <Tx>{profile.role}</Tx> · <Tx>{profile.crp}</Tx>
                </p>
                <p className="lp-author__bio">
                  <Tx>{livro.authorBio}</Tx>
                </p>
                <a className="text-link" href="./#sobre">
                  Conhecer a trajetória
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </section>

          {/* ---------- Perguntas frequentes (objeções) ---------- */}
          <section className="lp-section lp-faq" aria-labelledby="lp-faq-title">
            <div className="container lp-narrow">
              <h2 id="lp-faq-title" className="lp-h2">
                Perguntas frequentes
              </h2>
              <div className="lp-faq__list">
                {livro.faq.map((f) => (
                  <details key={f.q} className="lp-faq__item">
                    <summary>{f.q}</summary>
                    <p>
                      <Tx>{f.a}</Tx>
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- Garantia + chamada final ---------- */}
          <section className="lp-final" aria-labelledby="lp-final-title">
            <div className="container lp-final__inner">
              <div className="lp-guarantee">
                <span className="lp-guarantee__seal" aria-hidden="true">
                  7<small>dias</small>
                </span>
                <p>
                  <strong>Garantia de 7 dias.</strong> Se o livro não fizer sentido para você, peça o reembolso pela
                  Hotmart dentro do prazo — sem precisar justificar.
                </p>
              </div>
              <h2 id="lp-final-title" className="lp-final__title">
                Comece por entender.
                <br />
                <em>O resto vem com o tempo.</em>
              </h2>
              <div className="buy buy--center">
                <Buy variant="light" />
                <BuyMeta />
              </div>
            </div>
          </section>

          {/* ---------- Segurança ---------- */}
          <aside className="container lp-safety" aria-label="Se você está em risco">
            <p>
              <strong>Se você está em situação de violência ou risco:</strong> no Brasil, ligue <a href="tel:190">190</a>{' '}
              (Polícia) ou <a href="tel:180">180</a> (Central de Atendimento à Mulher). Em sofrimento emocional intenso, o
              CVV atende 24 horas pelo <a href="tel:188">188</a>. No exterior, procure o serviço de emergência local.
            </p>
            <p className="small muted">
              Este livro tem caráter informativo e não substitui avaliação nem acompanhamento psicológico.
            </p>
          </aside>
        </main>

        <Footer home="./" />

        {/* Barra fixa de compra no celular */}
        {livro.hotmartUrl && (
          <div className="lp-sticky">
            <span>
              <Tx>{livro.price}</Tx>
            </span>
            <Buy label="Comprar" />
          </div>
        )}
      </SmoothScroll>
    </MotionConfig>
  );
}
