import { createContext, useContext, useState, type ReactNode } from 'react';

export type Subject = '' | 'atendimento' | 'mentoria' | 'projetos' | 'livros' | 'outro';

type Ctx = { subject: Subject; setSubject: (s: Subject) => void };
const ContactIntent = createContext<Ctx>({ subject: '', setSubject: () => {} });

/** Permite que outras seções (ex.: Mentoria) pré-selecionem o assunto do formulário. */
export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState<Subject>('');
  return <ContactIntent.Provider value={{ subject, setSubject }}>{children}</ContactIntent.Provider>;
}

export const useContactIntent = () => useContext(ContactIntent);
