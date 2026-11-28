import { contact, profile } from '../content/site';
import { plain } from './text';

/** Número no formato internacional, só dígitos (ex.: 5511964225900). */
export const WHATSAPP_NUMBER = contact.whatsapp.replace(/\D/g, '');

/** "+55 11 96422-5900" para exibição. */
export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, '');
  const m = d.match(/^(55)(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]}-${m[4]}` : `+${d}`;
}

export type ContactSummary = {
  name: string;
  email: string;
  residence: string;
  subject: string;
  message: string;
};

/** Mensagem padrão enviada pelo WhatsApp com os dados do formulário. */
export function buildWhatsAppMessage(c: ContactSummary) {
  const first = plain(profile.name).split(' ')[0];
  return [
    `Olá, ${first}! Vim pelo site e gostaria de conversar.`,
    '',
    `*Nome:* ${c.name}`,
    `*E-mail:* ${c.email}`,
    `*Onde moro:* ${c.residence}`,
    `*Assunto:* ${c.subject}`,
    '',
    '*Mensagem:*',
    c.message,
  ].join('\n');
}

/** Link wa.me com a mensagem pronta. */
export function whatsappUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
