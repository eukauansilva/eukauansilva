/**
 * CONTEÚDO DO SITE — fonte única de verdade.
 *
 * Convenção: todo trecho entre [[colchetes duplos]] é um MARCADOR PROVISÓRIO.
 * Ele aparece destacado (tracejado) na página e é listado por `npm run check:content`.
 * Nenhum dado profissional (nome, CRP, formação, abordagem, preços, links) foi inventado:
 * substitua cada marcador por informação verificada antes de publicar.
 *
 * Campos de URL vazios ('') não geram links. Só preencha com destinos verificados.
 */

export type Link = { label: string; href: string };

export const profile = {
  name: '[[Nome Sobrenome]]',
  /** Ex.: "Psicóloga" ou "Psicólogo" — confirmar a forma preferida. */
  role: '[[Psicóloga / Psicólogo]]',
  /** Número de inscrição no Conselho Regional de Psicologia, ex.: "CRP 06/123456". */
  crp: '[[CRP 00/00000]]',
  /** Retrato profissional aprovado. Deixe `src` vazio até receber a foto real. */
  portrait: { src: '', alt: '' },
};

/**
 * Fotos ilustrativas geradas por IA (Canva), sem pessoas. Não retratam a/o profissional,
 * o consultório real nem os projetos reais: substitua por fotos próprias quando houver.
 */
export const photos = {
  hero: { src: 'fotos/canto-de-escuta.webp', alt: 'Poltrona clara ao lado de uma janela com luz suave, planta e mesinha com uma xícara' },
  closing: { src: 'fotos/janela-manha.webp', alt: '' },
};

export const hero = {
  /** Texto provisório (sem afirmações factuais). Reescrever a partir do posicionamento real. */
  headline: ['Um espaço', 'de escuta para', 'pensar, com calma,', 'o que importa.'],
  intro:
    'Aqui você conhece minha trajetória, os projetos e a mentoria que conduzo, os livros que escrevi e as leituras que recomendo — e encontra o caminho para entrar em contato, esteja no Brasil ou no exterior.',
  facts: [
    { label: 'Modalidade', value: '[[Online / presencial]]' },
    { label: 'Local', value: '[[Cidade, UF]]' },
    { label: 'Idioma', value: 'Português' },
  ],
};

export const about = {
  /**
   * Foto da profissional na seção Sobre mim (retrato real e aprovado).
   * Coloque o arquivo em public/fotos/ e preencha src, ex.: 'fotos/retrato-sobre.webp'.
   * Enquanto `src` estiver vazio, o site mostra um quadro reservado.
   */
  photo: { src: '', alt: '[[Retrato de Nome Sobrenome]]' },
  quote: '[[Uma frase curta que sintetize sua forma de trabalhar.]]',
  paragraphs: [
    '[[Parágrafo 1 — trajetória: como chegou à psicologia e o que orienta o seu trabalho.]]',
    '[[Parágrafo 2 — abordagem teórica e como ela se traduz na prática do atendimento.]]',
    '[[Parágrafo 3 — com quem trabalha, em quais contextos e o que a pessoa pode esperar do processo.]]',
  ],
  credentials: [
    { label: 'Formação', value: '[[Graduação em Psicologia — Instituição, ano]]' },
    { label: 'Pós-graduação', value: '[[Especialização / mestrado — Instituição, ano]]' },
    { label: 'Registro profissional', value: profile.crp },
    { label: 'Abordagem', value: '[[Abordagem teórica]]' },
  ],
  areas: ['[[Área de atuação 1]]', '[[Área de atuação 2]]', '[[Área de atuação 3]]'],
  /** Ex.: { label: 'Currículo Lattes', href: 'http://lattes.cnpq.br/...' } */
  links: [] as Link[],
  availability: [
    {
      title: 'No Brasil',
      text: '[[Descrever a modalidade de atendimento (online e/ou presencial), cidade e forma de agendamento.]]',
    },
    {
      title: 'Brasileiros no exterior',
      text: '[[Confirmar se e como o atendimento a brasileiros que vivem fora do país é oferecido, conforme as normas vigentes do Conselho Federal de Psicologia e a legislação do país de residência.]]',
    },
  ],
};

export type Project = {
  title: string;
  kind: string;
  year: string;
  status: string;
  description: string;
  href: string;
  /** Imagem do projeto. As atuais são ilustrativas (geradas); troque por fotos reais. */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    title: '[[Título do projeto]]',
    kind: '[[Projeto social / pesquisa / publicação]]',
    year: '[[Ano]]',
    status: '[[Em andamento]]',
    description:
      '[[Descrição em duas ou três frases: objetivo do projeto, contexto e público envolvido.]]',
    href: '',
    image: { src: 'fotos/projeto-roda.webp', alt: 'Vista de cima de uma roda de assentos vazios ao redor de uma planta' },
  },
  {
    title: '[[Título da iniciativa educativa]]',
    kind: '[[Curso / grupo de estudos / palestra]]',
    year: '[[Ano]]',
    status: '[[Concluído]]',
    description: '[[Descrição breve da iniciativa e do seu propósito.]]',
    href: '',
    image: { src: 'fotos/projeto-estudo.webp', alt: 'Livro aberto, caderno verde, lápis e xícara de chá sobre mesa de madeira' },
  },
  {
    title: '[[Título da publicação ou parceria]]',
    kind: '[[Artigo / capítulo / colaboração]]',
    year: '[[Ano]]',
    status: '[[Publicado]]',
    description: '[[Descrição breve e, se houver, onde a publicação pode ser lida.]]',
    href: '',
    image: { src: 'fotos/projeto-publicacao.webp', alt: 'Folhas impressas presas por um clipe, com uma caneta-tinteiro ao lado' },
  },
];

export const mentorship = {
  name: '[[Nome da mentoria]]',
  intro:
    '[[Em duas ou três frases: o que é a mentoria, a quem se destina e qual necessidade ela ajuda a trabalhar.]]',
  /** Mantém clara a diferença entre mentoria e psicoterapia. Confirmar o caráter da atividade. */
  disclaimer:
    'A mentoria é uma atividade de [[caráter educativo / desenvolvimento profissional]] e não equivale nem substitui o atendimento psicoterapêutico.',
  items: [
    { title: 'Para quem é', text: '[[Público da mentoria — ex.: estudantes, profissionais em início de carreira.]]' },
    { title: 'Objetivo', text: '[[O que a pessoa desenvolve ao longo da mentoria.]]' },
    { title: 'Temas', text: '[[Principais temas trabalhados.]]' },
    { title: 'Formato', text: '[[Individual ou em grupo; online ou presencial.]]' },
    { title: 'Duração e frequência', text: '[[Ex.: número de encontros e periodicidade.]]' },
    { title: 'Requisitos', text: '[[Pré-requisitos ou critérios de participação, se houver.]]' },
    { title: 'Investimento e inscrição', text: '[[Valor e forma de inscrição — ou “informações enviadas mediante contato”.]]' },
  ],
};

export const contact = {
  /** E-mail profissional. Vazio = não exibe link. */
  email: '',
  emailPlaceholder: '[[contato@seudominio.com.br]]',
  /** WhatsApp no formato internacional, só dígitos, ex.: '5511999999999'. Vazio = não exibe link. */
  whatsapp: '',
  whatsappPlaceholder: '[[+55 (00) 00000-0000]]',
  /** Link de agendamento externo, se existir. */
  bookingUrl: '',
  social: [] as Link[],
  socialPlaceholder: '[[Instagram, LinkedIn ou outros perfis profissionais]]',
  responseTime: '[[em até 2 dias úteis]]',
  timezoneNote: 'Horários informados no horário de Brasília (UTC−3).',
};

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'mentoria', label: 'Mentoria' },
  { id: 'contato', label: 'Contato' },
  { id: 'loja', label: 'Loja' },
] as const;

export type SectionId = (typeof nav)[number]['id'];
