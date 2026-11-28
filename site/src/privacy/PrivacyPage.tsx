import { ContentNotice } from '../components/ContentNotice';
import { Footer } from '../components/Footer';
import { contact, profile } from '../content/site';
import { Tx } from '../lib/text';

/**
 * MODELO de Política de Privacidade alinhado à LGPD (Lei nº 13.709/2018).
 * Deve ser revisado por profissional jurídico e ajustado ao serviço de formulário efetivamente usado.
 */
export function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <ContentNotice />
      <header className="site-header is-solid">
        <div className="site-header__inner container">
          <a className="brand" href="./">
            <img className="brand__logo" src="marca/tc-112.webp" alt="" width={124} height={112} />
            <span className="brand__text">
              <span className="brand__name">
                <Tx>{profile.name}</Tx>
              </span>
              <span className="brand__role">← Voltar ao site</span>
            </span>
          </a>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1} className="legal container">
        <p className="eyebrow">Documento</p>
        <h1>Política de Privacidade</h1>
        <p className="muted small">Última atualização: 28 de novembro de 2026.</p>

        <h2>1. Quem é responsável pelos dados</h2>
        <p>
          O controlador dos dados pessoais coletados neste site é <Tx>{profile.name}</Tx>, <Tx>{profile.role}</Tx>,{' '}
          <Tx>{profile.crp}</Tx>. Contato para assuntos de privacidade:{' '}
          {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Tx>{contact.emailPlaceholder}</Tx>}.
        </p>

        <h2>2. Quais dados são coletados</h2>
        <p>
          Apenas os dados que você informa voluntariamente no formulário de contato: nome, e-mail, se mora no Brasil ou
          no exterior (e, neste caso, o país), assunto, a forma como prefere continuar a conversa (WhatsApp ou e-mail) e a
          mensagem.
        </p>
        <p>
          O formulário <strong>não se destina</strong> ao envio de informações de saúde ou outros dados pessoais
          sensíveis. Pedimos que você não os inclua.
        </p>

        <h2>3. Para que os dados são usados</h2>
        <p>
          Exclusivamente para responder ao seu contato e, se você quiser, agendar o atendimento (terapia individual ou
          mentoria em grupo). Os dados não são usados para publicidade nem vendidos ou cedidos a terceiros.
        </p>

        <h2>4. Base legal</h2>
        <p>
          O tratamento se apoia no art. 7º, inciso V, da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), que permite
          o tratamento necessário a procedimentos preliminares relacionados a contrato do qual o titular seja parte, a
          pedido do titular: é você quem inicia o contato para pedir informações ou agendar um atendimento. A caixa de
          concordância do formulário registra também o seu consentimento (art. 7º, inciso I) para o uso dos dados nessa
          finalidade, que pode ser revogado a qualquer momento pelo contato do item 1.
        </p>

        <h2>5. Como a mensagem chega e onde os dados ficam</h2>
        <p>
          <strong>Se você escolher WhatsApp:</strong> o site apenas monta uma mensagem com os dados preenchidos e abre o
          WhatsApp. Nada é enviado pelo site; a mensagem só segue quando você toca em enviar, e a conversa passa a ser
          tratada pelo WhatsApp (Meta), segundo os termos e a política de privacidade desse serviço.
        </p>
        <p>
          <strong>Se você escolher e-mail:</strong> os dados são transmitidos por um serviço de envio de formulários (
          <Tx>{contact.emailProvider}</Tx>), que atua como operador e os encaminha ao e-mail profissional. Esse serviço pode
          armazenar os dados em servidores fora do Brasil; nesse caso, a transferência internacional ocorre apenas para
          viabilizar o atendimento ao seu pedido.
        </p>

        <h2>6. Por quanto tempo os dados são mantidos</h2>
        <p>
          Se o contato não resultar em atendimento, os dados recebidos pelo formulário são mantidos por até{' '}
          <strong>12 meses após o último contato</strong> e então eliminados, conforme o art. 16 da LGPD. Você pode pedir a
          eliminação antes desse prazo.
        </p>
        <p>
          Se um atendimento for iniciado, os registros decorrentes dele passam a seguir os prazos mínimos de guarda das
          normas do Conselho Federal de Psicologia (Resolução CFP nº 1/2009: no mínimo 5 anos), hipótese em que a
          conservação é permitida para cumprimento de obrigação legal ou regulatória (art. 16, inciso I, da LGPD).
        </p>

        <h2>7. Seus direitos</h2>
        <p>
          Nos termos do art. 18 da LGPD, você pode solicitar confirmação do tratamento, acesso, correção, anonimização,
          bloqueio ou eliminação dos seus dados, informação sobre compartilhamento e revogação do consentimento, pelo
          contato indicado no item 1.
        </p>

        <h2>8. Cookies e métricas</h2>
        <p>
          Este site não utiliza cookies de rastreamento nem ferramentas de análise de audiência. As fontes tipográficas
          são servidas pelo próprio site. Se isso mudar, esta política será atualizada.
        </p>

        <h2>9. Sigilo profissional</h2>
        <p>
          Informações compartilhadas no contexto de um eventual atendimento psicológico seguem o sigilo previsto no
          Código de Ética Profissional do Psicólogo, por canais apropriados — não por este formulário.
        </p>
      </main>
      <Footer home="./" />
    </>
  );
}
