import { contact, nav, profile } from '../content/site';
import { Tx } from '../lib/text';

export function Footer({ home = './' }: { home?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__id">
          <p className="site-footer__name">
            <Tx>{profile.name}</Tx>
          </p>
          <p className="small">
            <Tx>{profile.role}</Tx> · <Tx>{profile.crp}</Tx>
          </p>
          <p className="small site-footer__disclaimer">
            As informações deste site têm caráter informativo e não substituem atendimento psicológico. O contato pelo
            site não estabelece relação terapêutica.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="site-footer__nav">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`${home}#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__meta">
          {contact.email && (
            <p className="small">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          )}
          <p className="small">
            <a href="./politica-de-privacidade.html">Política de Privacidade</a>
          </p>
          <p className="small">
            Em crise? CVV <a href="tel:188">188</a> · SAMU <a href="tel:192">192</a>
          </p>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p className="small">
          © {year} <Tx>{profile.name}</Tx>. Todos os direitos reservados.
        </p>
        <a className="small back-top" href={`${home}#inicio`}>
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
