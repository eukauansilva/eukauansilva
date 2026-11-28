import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useContactIntent, type Subject } from '../lib/contactIntent';
import { buildWhatsAppMessage, whatsappUrl } from '../lib/whatsapp';
import { transition } from '../motion/tokens';
import { Alert, ArrowRight, Check } from './Icons';

const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ?? '';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured' | 'whatsapp';

type Values = {
  name: string;
  email: string;
  residence: 'brasil' | 'exterior' | '';
  country: string;
  subject: Subject;
  preferred: 'email' | 'whatsapp';
  message: string;
  consent: boolean;
  website: string; // honeypot anti-spam (invisível)
};

type Errors = Partial<Record<keyof Values, string>>;

const initial: Values = {
  name: '',
  email: '',
  residence: '',
  country: '',
  subject: '',
  preferred: 'whatsapp',
  message: '',
  consent: false,
  website: '',
};

const subjects: { value: Subject; label: string }[] = [
  { value: 'atendimento', label: 'Terapia online individual' },
  { value: 'mentoria', label: 'Mentoria com terapia em grupo' },
  { value: 'projetos', label: 'Projetos e parcerias' },
  { value: 'livros', label: 'Livro' },
  { value: 'outro', label: 'Outro assunto' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Informe seu nome.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Informe um e-mail válido, por exemplo nome@exemplo.com.';
  if (!v.residence) e.residence = 'Selecione onde você mora.';
  if (v.residence === 'exterior' && v.country.trim().length < 2) e.country = 'Informe o país em que você mora.';
  if (!v.subject) e.subject = 'Selecione o assunto.';
  if (v.message.trim().length < 10) e.message = 'Escreva uma mensagem breve (mínimo de 10 caracteres).';
  if (v.message.length > 1200) e.message = 'A mensagem deve ter no máximo 1.200 caracteres.';
  if (!v.consent) e.consent = 'É necessário concordar com o uso dos dados para responder ao contato.';
  return e;
}

export function ContactForm() {
  const { subject: intent } = useContactIntent();
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [waUrl, setWaUrl] = useState('');
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = 'contato-form'; // formulário único na página: ids estáveis e legíveis
  const reduce = useReducedMotion();

  // Pré-seleciona o assunto quando o visitante chega por outra seção (ex.: Mentoria).
  useEffect(() => {
    if (intent) setValues((v) => ({ ...v, subject: intent }));
  }, [intent]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === 'submitting') return;
    const found = validate(values);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      setStatus('idle');
      requestAnimationFrame(() => {
        summaryRef.current?.focus();
      });
      return;
    }
    // Honeypot preenchido = bot. Não envia e não informa sucesso.
    if (values.website) return;

    const summary = {
      name: values.name.trim(),
      email: values.email.trim(),
      residence: values.residence === 'brasil' ? 'Brasil' : values.country.trim(),
      subject: subjects.find((s) => s.value === values.subject)?.label ?? '',
      message: values.message.trim(),
    };

    // WhatsApp: monta a mensagem padrão e abre a conversa com a profissional.
    // Nada é enviado pelo site: a pessoa confere e toca em "enviar" no próprio WhatsApp.
    if (values.preferred === 'whatsapp') {
      const url = whatsappUrl(buildWhatsAppMessage(summary));
      setWaUrl(url);
      window.open(url, '_blank', 'noopener');
      setStatus('whatsapp');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    // E-mail: o formulário é entregue no e-mail da profissional pelo serviço configurado.
    if (!ENDPOINT) {
      setWaUrl(whatsappUrl(buildWhatsAppMessage(summary)));
      setStatus('unconfigured');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Novo contato pelo site — ${summary.subject}`,
          nome: summary.name,
          email: summary.email,
          residencia: summary.residence,
          assunto: summary.subject,
          contato_preferido: 'E-mail',
          mensagem: summary.message,
          consentimento_lgpd: true,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setValues(initial);
    } catch {
      setWaUrl(whatsappUrl(buildWhatsAppMessage(summary)));
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorList = Object.entries(errors).filter(([, m]) => m) as [keyof Values, string][];
  const fid = (k: keyof Values) => `${uid}-${k}`;
  const describedBy = (k: keyof Values, hint?: boolean) =>
    [hint ? `${fid(k)}-hint` : '', errors[k] ? `${fid(k)}-error` : ''].filter(Boolean).join(' ') || undefined;
  const fieldError = (k: keyof Values) =>
    errors[k] ? (
      <p className="field__error" id={`${fid(k)}-error`}>
        <Alert size={16} />
        {errors[k]}
      </p>
    ) : null;

  if (status === 'success') {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        className="form-status form-status--success"
        role="status"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition.state}
      >
        <Check size={22} />
        <div>
          <h3>Mensagem enviada</h3>
          <p>Obrigado pelo contato. Sua mensagem foi recebida e será respondida pelo canal que você indicou.</p>
          <button type="button" className="text-link" onClick={() => setStatus('idle')}>
            Enviar outra mensagem
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit} aria-describedby={`${uid}-privacy-hint`}>
      <AnimatePresence>
        {errorList.length > 0 && (
          <motion.div
            ref={summaryRef}
            tabIndex={-1}
            className="form-summary"
            role="alert"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={transition.state}
          >
            <p>
              <strong>Revise {errorList.length === 1 ? 'o campo abaixo' : `os ${errorList.length} campos abaixo`}:</strong>
            </p>
            <ul>
              {errorList.map(([k, msg]) => (
                <li key={k}>
                  <a
                    href={`#${fid(k)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(fid(k));
                      el?.scrollIntoView({ block: 'center' });
                      el?.focus({ preventScroll: true });
                    }}
                  >
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="form__notice" id={`${uid}-privacy-hint`}>
        <Alert size={18} />
        <span>
          Por favor, <strong>não inclua informações clínicas</strong> (diagnósticos, histórico de saúde ou relatos
          sensíveis) neste formulário. Ele serve apenas para um primeiro contato.
        </span>
      </p>

      <div className="form__row">
        <div className={`field${errors.name ? ' has-error' : ''}`}>
          <label htmlFor={fid('name')}>Nome</label>
          <input
            id={fid('name')}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            required
          />
          {fieldError('name')}
        </div>

        <div className={`field${errors.email ? ' has-error' : ''}`}>
          <label htmlFor={fid('email')}>E-mail</label>
          <input
            id={fid('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            required
          />
          {fieldError('email')}
        </div>
      </div>

      <div className="form__row">
        <fieldset className={`field field--choices${errors.residence ? ' has-error' : ''}`} aria-describedby={describedBy('residence')}>
          <legend>Onde você mora?</legend>
          <div className="choices" id={fid('residence')} tabIndex={-1}>
            {(
              [
                ['brasil', 'No Brasil'],
                ['exterior', 'Fora do Brasil'],
              ] as const
            ).map(([val, label]) => (
              <label key={val} className="choice">
                <input
                  type="radio"
                  name="residence"
                  value={val}
                  checked={values.residence === val}
                  onChange={() => set('residence', val)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          {fieldError('residence')}
        </fieldset>

        <div className={`field${errors.subject ? ' has-error' : ''}`}>
          <label htmlFor={fid('subject')}>Assunto</label>
          <div className="select">
            <select
              id={fid('subject')}
              name="subject"
              value={values.subject}
              onChange={(e) => set('subject', e.target.value as Subject)}
              aria-invalid={!!errors.subject}
              aria-describedby={describedBy('subject')}
              required
            >
              <option value="" disabled>
                Selecione
              </option>
              {subjects.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          {fieldError('subject')}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {values.residence === 'exterior' && (
          <motion.div
            key="country"
            className={`field${errors.country ? ' has-error' : ''}`}
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={transition.state}
          >
            <label htmlFor={fid('country')}>País de residência</label>
            <input
              id={fid('country')}
              name="country"
              autoComplete="country-name"
              value={values.country}
              onChange={(e) => set('country', e.target.value)}
              aria-invalid={!!errors.country}
              aria-describedby={describedBy('country', true)}
            />
            <p className="field__hint" id={`${fid('country')}-hint`}>
              Usado apenas para verificar a disponibilidade de atendimento no seu país.
            </p>
            {fieldError('country')}
          </motion.div>
        )}
      </AnimatePresence>

      <fieldset className="field field--choices">
        <legend>Como prefere continuar a conversa?</legend>
        <div className="choices">
          {(
            [
              ['whatsapp', 'WhatsApp'],
              ['email', 'E-mail'],
            ] as const
          ).map(([val, label]) => (
            <label key={val} className="choice">
              <input
                type="radio"
                name="preferred"
                value={val}
                checked={values.preferred === val}
                onChange={() => set('preferred', val)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="field__hint form__route" id={`${uid}-route-hint`}>
        {values.preferred === 'whatsapp'
          ? 'Ao enviar, o WhatsApp abre com uma mensagem pronta com estes dados. Ela só é enviada quando você tocar em enviar.'
          : 'Sua mensagem chega ao e-mail da profissional, e a resposta vem para o e-mail informado acima.'}
      </p>

      <div className={`field${errors.message ? ' has-error' : ''}`}>
        <label htmlFor={fid('message')}>Mensagem</label>
        <textarea
          id={fid('message')}
          name="message"
          rows={5}
          maxLength={1200}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message', true)}
          required
        />
        <p className="field__hint" id={`${fid('message')}-hint`}>
          Conte brevemente como posso ajudar. {values.message.length}/1.200 caracteres.
        </p>
        {fieldError('message')}
      </div>

      {/* Honeypot: invisível para pessoas, preenchido por robôs. */}
      <div className="hp" aria-hidden="true">
        <label>
          Não preencha este campo
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={values.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </label>
      </div>

      <div className={`field field--check${errors.consent ? ' has-error' : ''}`}>
        <label className="check" htmlFor={fid('consent')}>
          <input
            id={fid('consent')}
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy('consent')}
          />
          <span>
            Concordo com o uso dos meus dados exclusivamente para responder a este contato e agendar o atendimento, conforme a{' '}
            <a href="./politica-de-privacidade.html">Política de Privacidade</a>.
          </span>
        </label>
        {fieldError('consent')}
      </div>

      <div className="form__footer">
        <button type="submit" className="button button--primary" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Enviando…
            </>
          ) : (
            <>
              {values.preferred === 'whatsapp' ? 'Continuar no WhatsApp' : 'Enviar por e-mail'}
              <ArrowRight />
            </>
          )}
        </button>
        <p className="small muted">O envio de uma mensagem não estabelece relação terapêutica.</p>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="form__live">
        {status === 'whatsapp' && (
          <div className="form-status form-status--success" role="status">
            <Check size={22} />
            <div>
              <h3>Sua mensagem está pronta no WhatsApp</h3>
              <p>
                Abrimos o WhatsApp da profissional com a mensagem preenchida. <strong>Confira e toque em enviar</strong> para
                concluir — até lá, nada foi enviado.
              </p>
              <a className="button button--small" href={waUrl} target="_blank" rel="noopener noreferrer">
                Abrir o WhatsApp novamente
                <ArrowRight />
              </a>
            </div>
          </div>
        )}
        {status === 'error' && (
          <div className="form-status form-status--error" role="alert">
            <Alert size={22} />
            <div>
              <h3>Não foi possível enviar</h3>
              <p>
                Sua mensagem <strong>não foi enviada</strong> por uma falha de conexão ou do serviço de envio. Seus dados
                continuam preenchidos — tente novamente em instantes ou continue pelo WhatsApp.
              </p>
              {waUrl && (
                <a className="button button--small" href={waUrl} target="_blank" rel="noopener noreferrer">
                  Continuar no WhatsApp
                  <ArrowRight />
                </a>
              )}
            </div>
          </div>
        )}
        {status === 'unconfigured' && (
          <div className="form-status form-status--error" role="alert">
            <Alert size={22} />
            <div>
              <h3>Envio por e-mail indisponível no momento</h3>
              <p>
                O envio por e-mail ainda não foi configurado, portanto <strong>nenhuma mensagem foi enviada</strong>. Você pode
                continuar pelo WhatsApp com a mesma mensagem.
              </p>
              {waUrl && (
                <a className="button button--small" href={waUrl} target="_blank" rel="noopener noreferrer">
                  Continuar no WhatsApp
                  <ArrowRight />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
