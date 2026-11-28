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
import { BoundaryCircles, BreathingCircle, CalmWave, NoiseWave, StepIcon, UntanglingThread } from './Graphics';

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

function BuyMeta({ guarantee = true }: { guarantee?: boolean }) {
  return (
    <p className="buy__meta">
      <span>
        <Tx>{livro.price}</Tx>
      </span>
      <span aria-hidden="true">·</span>
      <span>Compra segura pela Hotmart</span>
      {guarantee && (
        <>
          <span aria-hidden="true">·</span>
          <span>Garantia de 7 dias</span>
        </>
      )}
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
          {/* ---------- 1. Topo: promessa ---------- */}
          <section className="lp-hero" aria-labelledby="lp-title">
            <div className="container lp-hero__grid">
              <div className="lp-hero__copy">
                <p className="lp-kicker">
                  <Tx>{livro.title}</Tx> · de Tatiane Cori, psicóloga
                </p>
                <h1 id="lp-title" className="lp-hero__title">
                  <SplitWords text={livro.headline} onView={false} stagger={0.045} />
                </h1>
                <p className="lp-hero__subtitle">{livro.subtitle}</p>
                <div className="buy">
                  <Buy />
                  <BuyMeta />
                </div>
              </div>
              <div className="lp-hero__visual">
                <Book3D />
              </div>
            </div>
            {/* Fio que se desembaraça: atravessa a base do topo, de confuso a calmo. */}
            <UntanglingThread className="lp-hero__thread" />
          </section>

          {/* ---------- 2. Pensamentos de quem está decidindo ---------- */}
          <section className="lp-section lp-thoughts" aria-labelledby="lp-thoughts-title">
            <div className="container">
              <h2 id="lp-thoughts-title" className="lp-h2 lp-h2--center lp-h2--wide">
                Você não precisa de mais um vídeo dizendo que <em>“todo mundo é narcisista”</em>.
              </h2>
              <p className="lp-lead lp-lead--center">
                Precisa de informação séria para entender o que aconteceu com você.
              </p>
              <Reveal as="ul" className="lp-thoughts__grid">
                {livro.thoughts.map((t) => (
                  <li key={t.quote} className="lp-thought">
                    <p className="lp-thought__quote">{t.quote}</p>
                    <p>{t.text}</p>
                  </li>
                ))}
              </Reveal>
            </div>
          </section>

          {/* ---------- 3. Identificação + limites ---------- */}
          <section className="lp-section lp-pains" aria-labelledby="lp-pains-title">
            <div className="container lp-pains__grid">
              <div>
                <h2 id="lp-pains-title" className="lp-h2">
                  Talvez você reconheça alguma destas situações
                </h2>
                <ul className="lp-pains__list">
                  {livro.pains.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="lp-pains__note">{livro.painsNote}</p>
              </div>
              <figure className="lp-pains__figure">
                <BoundaryCircles />
                <figcaption>Entender o que é seu — e o que é do outro.</figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- 4. O caminho em 3 passos ---------- */}
          <section className="lp-section lp-steps" aria-labelledby="lp-steps-title">
            <div className="container">
              <h2 id="lp-steps-title" className="lp-h2 lp-h2--center">
                O caminho que o livro propõe
              </h2>
              <ol className="lp-steps__grid">
                {livro.steps.map((st, i) => (
                  <li key={st.title} className="lp-step">
                    <StepIcon index={i} />
                    <p className="lp-step__num">Passo {i + 1}</p>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- 5. Comparação ---------- */}
          <section className="lp-section lp-compare" aria-labelledby="lp-compare-title">
            <div className="container">
              <h2 id="lp-compare-title" className="lp-h2 lp-h2--center lp-h2--wide">
                Informação solta confunde. <em>Informação organizada acolhe.</em>
              </h2>
              <div className="lp-compare__grid">
                <div className="lp-compare__col lp-compare__col--without">
                  <NoiseWave />
                  <h3>Informação solta na internet</h3>
                  <ul>
                    {livro.compare.without.map((t) => (
                      <li key={t}>
                        <span aria-hidden="true">×</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lp-compare__col lp-compare__col--with">
                  <CalmWave />
                  <h3>Neste livro</h3>
                  <ul>
                    {livro.compare.with.map((t) => (
                      <li key={t}>
                        <Check size={18} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 6. O que você leva ---------- */}
          <section className="lp-section lp-benefits" aria-labelledby="lp-benefits-title">
            <div className="container">
              <h2 id="lp-benefits-title" className="lp-h2 lp-h2--center">
                O que você leva deste livro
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

          {/* ---------- 7. O que você recebe ---------- */}
          <section className="lp-section lp-inside" aria-labelledby="lp-inside-title">
            <div className="container lp-inside__grid">
              <div>
                <h2 id="lp-inside-title" className="lp-h2">
                  O que você recebe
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
                  <div>
                    <dt>Compra</dt>
                    <dd>Pela Hotmart, com garantia de 7 dias</dd>
                  </div>
                </dl>
              </div>
              <div>
                <p className="lp-kicker lp-chapters__kicker">Sumário</p>
                <ol className="lp-chapters">
                  {livro.chapters.map((c, i) => (
                    <li key={i}>
                      <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <Tx>{c}</Tx>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ---------- 8. Para quem é ---------- */}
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

          {/* ---------- 9. A autora ---------- */}
          <section className="lp-section lp-author" aria-labelledby="lp-author-title">
            <div className="container lp-author__grid">
              {about.photo.src && (
                <figure className="lp-author__photo">
                  <img src={about.photo.src} alt={plain(about.photo.alt)} width={800} height={1000} loading="lazy" decoding="async" />
                </figure>
              )}
              <div>
                <p className="lp-kicker">Quem escreveu</p>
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

          {/* ---------- 10. Oferta + garantia ---------- */}
          <section className="lp-offer" aria-labelledby="lp-offer-title">
            <div className="container lp-offer__grid">
              <div className="lp-offer__card">
                <p className="lp-kicker">O livro</p>
                <h2 id="lp-offer-title" className="lp-offer__title">
                  <Tx>{livro.title}</Tx>
                </h2>
                <ul className="lp-offer__list">
                  <li>
                    <Check size={18} /> Livro completo — <Tx>{livro.format}</Tx>
                  </li>
                  <li>
                    <Check size={18} /> Escrito por psicóloga com registro no CRP
                  </li>
                  <li>
                    <Check size={18} /> Garantia de 7 dias pela Hotmart
                  </li>
                </ul>
                <p className="lp-offer__price">
                  <Tx>{livro.price}</Tx>
                </p>
                <p className="lp-offer__installments">
                  <Tx>{livro.installments}</Tx>
                </p>
                <div className="buy buy--center">
                  <Buy variant="light" />
                </div>
                <p className="lp-offer__payments">
                  <Tx>{livro.payments}</Tx>
                </p>
              </div>
              <div className="lp-guarantee">
                <span className="lp-guarantee__seal" aria-hidden="true">
                  7<small>dias</small>
                </span>
                <div>
                  <h3>Garantia de 7 dias</h3>
                  <p>
                    Se o livro não fizer sentido para você, peça o reembolso pela Hotmart dentro do prazo — sem precisar
                    justificar. É o seu direito de arrependimento em compras pela internet (Código de Defesa do
                    Consumidor, art. 49).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 11. Perguntas frequentes ---------- */}
          <section className="lp-section lp-faq" aria-labelledby="lp-faq-title">
            <div className="container lp-faq__grid">
              <div>
                <p className="lp-kicker">Perguntas frequentes</p>
                <h2 id="lp-faq-title" className="lp-h2">
                  Ainda tem alguma dúvida?
                </h2>
              </div>
              <div className="lp-faq__list">
                {livro.faq.map((f, i) => (
                  <details key={f.q} className="lp-faq__item">
                    <summary>
                      <span className="lp-faq__num" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {f.q}
                    </summary>
                    <p>
                      <Tx>{f.a}</Tx>
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- 12. Fechamento acolhedor ---------- */}
          <section className="lp-close" aria-labelledby="lp-close-title">
            <div className="container lp-close__inner">
              <BreathingCircle />
              <h2 id="lp-close-title" className="lp-close__title">
                Entender o que você viveu <em>começa por uma página.</em>
              </h2>
              <p className="lp-lead lp-lead--center">
                Neste livro, a psicóloga Tatiane Cori traduz o conhecimento técnico sobre o transtorno de personalidade
                narcisista em uma leitura clara e acolhedora — com o mesmo cuidado de quem acompanha, na terapia online,
                pessoas no Brasil e no exterior. Comece hoje, no seu ritmo.
              </p>
              <ul className="lp-close__assurances">
                <li>
                  <Check size={16} /> Escrito por psicóloga com registro no CRP
                </li>
                <li>
                  <Check size={16} /> Base técnica, linguagem acolhedora
                </li>
                <li>
                  <Check size={16} /> Leitura no seu tempo
                </li>
              </ul>
              <div className="buy buy--center">
                <Buy label="Quero começar a entender" />
                <BuyMeta guarantee={false} />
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
