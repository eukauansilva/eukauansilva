import { contact } from '../content/site';
import { formatPhone } from '../lib/whatsapp';
import { Tx } from '../lib/text';
import { Reveal } from '../motion/Reveal';
import { ContactForm } from './ContactForm';
import { ArrowUpRight, Calendar, Chat, Mail } from './Icons';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const waLabel = contact.whatsapp ? formatPhone(contact.whatsapp) : '';

  return (
    <section id="contato" className="section contact" aria-labelledby="contato-title">
      <div className="container contact__grid">
        <div className="contact__aside">
          <SectionHeading
            index="04"
            eyebrow="Contato"
            id="contato-title"
            title="Vamos conversar"
            size="xl"
            split
            lead="Escreva para tirar dúvidas, saber sobre disponibilidade ou conhecer a mentoria — do Brasil ou de onde você estiver."
          />

          <ul className="channels">
            <li>
              <Mail />
              <div>
                <span className="channels__label">E-mail</span>
                {contact.email ? (
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                ) : (
                  <span>
                    <Tx>{contact.emailPlaceholder}</Tx>
                  </span>
                )}
              </div>
            </li>
            <li>
              <Chat />
              <div>
                <span className="channels__label">WhatsApp</span>
                {contact.whatsapp ? (
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    {waLabel}
                    <span className="visually-hidden"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <span>
                    <Tx>{contact.whatsappPlaceholder}</Tx>
                  </span>
                )}
              </div>
            </li>
            {contact.bookingUrl && (
              <li>
                <Calendar />
                <div>
                  <span className="channels__label">Agendamento</span>
                  <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer">
                    Ver horários disponíveis <ArrowUpRight size={14} />
                    <span className="visually-hidden"> (abre em nova aba)</span>
                  </a>
                </div>
              </li>
            )}
            <li className="channels__social">
              <span className="channels__label">Redes</span>
              {contact.social.length > 0 ? (
                <span className="inline-links">
                  {contact.social.map((s) => (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                      <span className="visually-hidden"> (abre em nova aba)</span>
                    </a>
                  ))}
                </span>
              ) : (
                <span>
                  <Tx>{contact.socialPlaceholder}</Tx>
                </span>
              )}
            </li>
          </ul>

          <div className="next-steps">
            <h3>O que acontece depois</h3>
            <ol>
              <li>Você preenche o formulário e escolhe continuar pelo WhatsApp ou por e-mail.</li>
              <li>
                Pelo WhatsApp, a conversa já começa com os seus dados; por e-mail, respondo no endereço informado,{' '}
                <Tx>{contact.responseTime}</Tx>.
              </li>
              <li>Combinamos o horário, o formato e a forma de pagamento — do Brasil ou do exterior.</li>
            </ol>
            <p className="small muted">{contact.timezoneNote}</p>
          </div>

          <div className="emergency">
            <h3>Em uma situação de crise</h3>
            <p>
              Este site e este formulário <strong>não oferecem atendimento de emergência</strong>. No Brasil, procure o
              CVV pelo telefone <a href="tel:188">188</a> (24 horas, gratuito) ou o SAMU pelo{' '}
              <a href="tel:192">192</a>. Fora do Brasil, ligue para o serviço de emergência local.
            </p>
          </div>
        </div>

        <Reveal className="contact__form-wrap">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
