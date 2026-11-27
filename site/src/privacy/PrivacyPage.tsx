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
        <p className="muted small">
          <Tx>[[Modelo a ser revisado por profissional jurídico. Última atualização: dd/mm/aaaa.]]</Tx>
        </p>

        <h2>1. Quem é responsável pelos dados</h2>
        <p>
          O controlador dos dados pessoais coletados neste site é <Tx>{profile.name}</Tx>, <Tx>{profile.role}</Tx>,{' '}
          <Tx>{profile.crp}</Tx>. Contato para assuntos de privacidade:{' '}
          {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Tx>{contact.emailPlaceholder}</Tx>}.
        </p>

        <h2>2. Quais dados são coletados</h2>
        <p>
          Apenas os dados que você informa voluntariamente no formulário de contato: nome, e-mail, se mora no Brasil ou
          no exterior (e, neste caso, o país), assunto, forma preferida de resposta, telefone (somente se escolher
          WhatsApp) e a mensagem.
        </p>
        <p>
          O formulário <strong>não se destina</strong> ao envio de informações de saúde ou outros dados pessoais
          sensíveis. Pedimos que você não os inclua.
        </p>

        <h2>3. Para que os dados são usados</h2>
        <p>
          Exclusivamente para responder ao seu contato e, se for o caso, combinar os próximos passos. Os dados não são
          usados para publicidade nem vendidos ou cedidos a terceiros.
        </p>

        <h2>4. Base legal</h2>
        <p>
          <Tx>[[Confirmar com assessoria jurídica — ex.: consentimento (art. 7º, I) e/ou procedimentos preliminares a contrato a pedido do titular (art. 7º, V) da LGPD.]]</Tx>
        </p>

        <h2>5. Compartilhamento e armazenamento</h2>
        <p>
          As mensagens são transmitidas por meio do serviço <Tx>[[nome do provedor do formulário]]</Tx>, que atua como
          operador. <Tx>[[Informar se há transferência internacional de dados e onde ficam armazenados.]]</Tx>
        </p>

        <h2>6. Por quanto tempo os dados são mantidos</h2>
        <p>
          <Tx>[[Definir prazo de retenção — ex.: até 12 meses após o último contato, salvo obrigação legal.]]</Tx>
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
