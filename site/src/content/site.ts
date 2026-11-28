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
  name: 'Tatiane Cori',
  role: 'Psicóloga',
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
    'Aqui você conhece minha trajetória, a terapia online individual, a mentoria com terapia em grupo, o livro que escrevi e as leituras que recomendo — e encontra o caminho para entrar em contato, esteja no Brasil ou no exterior.',
  facts: [
    { label: 'Modalidade', value: 'Online' },
    { label: 'Formatos', value: 'Individual e em grupo' },
    { label: 'Idioma', value: 'Português' },
  ],
};

export const about = {
  /**
   * Foto da profissional na seção Sobre mim (retrato real e aprovado).
   * Coloque o arquivo em public/fotos/ e preencha src, ex.: 'fotos/retrato-sobre.webp'.
   * Enquanto `src` estiver vazio, o site mostra um quadro reservado.
   */
  photo: { src: 'fotos/tatiane-cori.webp', alt: 'Retrato de Tatiane Cori, com cabelos cacheados e jaqueta jeans' },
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
  /** Versão curta das áreas (mesmos temas da seção "Áreas de atuação", em `themes`). */
  areas: [
    'Narcisismo',
    'Ansiedade',
    'Depressão',
    'Transtorno bipolar',
    'Borderline',
    'Burnout',
    'Estresse pós-traumático',
  ],
  /** Ex.: { label: 'Currículo Lattes', href: 'http://lattes.cnpq.br/...' } */
  links: [] as Link[],
  availability: [
    {
      title: 'No Brasil e para Brasileiros no exterior',
      text: 'Atendimento online: terapia individual e mentoria com terapia em grupo.',
    },
    {
      title: 'Como agendar',
      text: 'Pelo formulário de contato. Você escolhe receber a resposta pelo WhatsApp ou por e-mail.',
    },
  ],
};

/** Com o que trabalho — serviços confirmados pela profissional. */
export const services = [
  {
    title: 'Terapia online individual',
    text: 'Atendimento psicológico individual, online.',
    href: '#contato',
    cta: 'Agendar uma conversa',
  },
  {
    title: 'Mentoria online com terapia em grupo',
    text: '12 sessões ao longo de 3 meses, online e em grupo. Cartão, PIX e, no exterior, transferência internacional ou link de pagamento.',
    href: '#mentoria',
    cta: 'Conhecer a mentoria',
  },
  {
    title: 'Livro autoral',
    text: 'Sobre o transtorno de personalidade narcisista. À venda pela Hotmart.',
    href: 'livro.html',
    cta: 'Conhecer o livro',
  },
];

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
    title: 'Canal no YouTube — Tarot Terapêutico',
    kind: 'Canal no YouTube',
    year: '[[Ano de início]]',
    status: 'Em crescimento',
    description:
      'Canal voltado ao Tarot Terapêutico. É um trabalho independente da atuação como psicóloga e não constitui atendimento psicológico.',
    /** Link do canal (ex.: https://www.youtube.com/@...). Vazio = sem link. */
    href: '',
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

/**
 * ÁREAS DE ATUAÇÃO (seção própria, depois de "Sobre mim").
 * Descrições informativas e sem promessa de resultado (Código de Ética do CFP).
 */
export const themes = {
  title: 'Temas que acompanho na terapia',
  intro:
    'Estes são os principais temas que trabalho na terapia individual online. Se você se reconhece em algum deles, ou em algo que não está aqui, podemos conversar.',
  /** Tema em destaque (assunto do livro autoral). */
  featured: {
    title: 'Narcisismo',
    detail: 'O transtorno de personalidade narcisista e os efeitos de conviver com ele',
    text: 'Para quem convive ou conviveu com uma pessoa narcisista, no amor, na família ou no trabalho, e carrega manipulação, culpa, confusão e autoestima abalada. Também para quem quer entender os próprios traços narcisistas.',
    link: { label: 'Conhecer o livro sobre o tema', href: 'livro.html' },
  },
  items: [
    {
      title: 'Ansiedade',
      detail: 'Generalizada (TAG) e nos relacionamentos',
      text: 'Preocupação constante, dificuldade de desligar a mente, insegurança e medo de abandono nas relações.',
    },
    {
      title: 'Depressão',
      text: 'Tristeza persistente, perda de interesse, cansaço e a sensação de que as coisas perderam o sentido.',
    },
    {
      title: 'Transtorno afetivo bipolar',
      text: 'Oscilações de humor entre fases depressivas e de euforia ou irritabilidade. A terapia caminha junto com o acompanhamento psiquiátrico.',
    },
    {
      title: 'Transtorno de personalidade borderline',
      text: 'Emoções muito intensas, relações instáveis, impulsividade e medo de ser deixada ou deixado.',
    },
    {
      title: 'Burnout',
      detail: 'Esgotamento profissional',
      text: 'Exaustão ligada ao trabalho, distanciamento e a sensação de não dar mais conta.',
    },
    {
      title: 'Estresse pós-traumático',
      detail: 'TEPT',
      text: 'Lembranças que voltam sem pedir licença, sobressaltos e evitação depois de uma experiência traumática.',
    },
  ] as { title: string; detail?: string; text: string }[],
  note: 'Esta lista não é um diagnóstico. Em situação de crise, ligue para o CVV (188, 24 horas) ou procure o serviço de emergência mais próximo.',
};

export const mentorship = {
  name: '[[Nome da mentoria]]',
  intro:
    'Mentoria online com terapia em grupo: 12 sessões ao longo de 3 meses. [[Em uma ou duas frases: a quem se destina e o que ela ajuda a trabalhar.]]',
  /** Nota sobre o formato. Confirmar a redação com a profissional. */
  disclaimer:
    'Os encontros são online e em grupo, conduzidos pela psicóloga Tatiane Cori. [[Confirmar se há atendimento individual complementar.]]',
  items: [
    { title: 'Para quem é', text: '[[Público da mentoria — ex.: estudantes, profissionais em início de carreira.]]' },
    { title: 'Objetivo', text: '[[O que a pessoa desenvolve ao longo da mentoria.]]' },
    { title: 'Temas', text: '[[Principais temas trabalhados.]]' },
    { title: 'Formato', text: 'Online, com terapia em grupo.' },
    { title: 'Duração e frequência', text: '12 sessões ao longo de 3 meses. A periodicidade é combinada com cada grupo.' },
    { title: 'Requisitos', text: '[[Pré-requisitos ou critérios de participação, se houver.]]' },
    { title: 'Investimento e inscrição', text: 'No Brasil: cartão de crédito, cartão de débito e PIX. No exterior: transferência bancária internacional e link de pagamento.' },
  ],
};

export const contact = {
  /** E-mail profissional. Vazio = não exibe link. */
  email: '',
  emailPlaceholder: '[[contato@seudominio.com.br]]',
  /** WhatsApp no formato internacional, só dígitos, ex.: '5511999999999'. Vazio = não exibe link. */
  whatsapp: '5511964225900',
  /** Serviço que entrega o formulário no e-mail da profissional (ver README: "Formulário por e-mail"). */
  emailProvider: 'Formspree',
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
  { id: 'atuacao', label: 'Atuação' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'mentoria', label: 'Mentoria' },
  { id: 'contato', label: 'Contato' },
  { id: 'loja', label: 'Loja' },
] as const;

export type SectionId = (typeof nav)[number]['id'];
