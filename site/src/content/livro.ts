/**
 * LANDING PAGE DO LIVRO AUTORAL — conteúdo (livro.html)
 *
 * A copy foi escrita a partir do TEMA informado (transtorno de personalidade narcisista)
 * e precisa ser validada com o conteúdo REAL do livro antes de publicar:
 * enquanto `reviewed` for false, `npm run check:content` acusa pendência.
 *
 * Regras seguidas (ética profissional / CFP e Código de Defesa do Consumidor):
 * - sem promessa de cura ou resultado garantido; sem depoimentos inventados;
 * - sem escassez ou urgência falsas; sem incentivo a "diagnosticar" outras pessoas;
 * - deixa claro que o livro não substitui acompanhamento psicológico.
 */

export const livro = {
  /** Troque para true depois que a autora revisar a copy com o sumário real do livro. */
  reviewed: false,

  title: '[[Título do livro]]',
  /** Promessa principal (H1). */
  headline: 'Entenda o que você viveu — e volte a confiar no que você sente.',
  subtitle:
    'Um guia para entender o transtorno de personalidade narcisista, reconhecer seus efeitos nas relações e recuperar a clareza sobre o que você sente.',
  /** Link do produto na Hotmart (ex.: https://pay.hotmart.com/...). Vazio = sem botão de compra. */
  hotmartUrl: '',
  price: '[[R$ 00,00]]',
  /** Ex.: 'E-book (PDF)', 'Livro físico', '128 páginas'. */
  format: '[[Formato — e-book, livro físico]]',
  pages: '[[Nº de páginas]]',
  cover: { src: '', alt: 'Capa do livro' },

  /** Pensamentos comuns de quem está decidindo (cartões de citação). */
  thoughts: [
    {
      quote: 'Será que sou eu que estou exagerando?',
      text: 'Depois de ouvir tantas vezes que é “sensível demais”, fica difícil confiar na própria percepção.',
    },
    {
      quote: 'Já li de tudo e continuo sem entender.',
      text: 'Vídeos curtos e listas soltas explicam pouco e, às vezes, confundem mais.',
    },
    {
      quote: 'Tenho vergonha de admitir o que vivi.',
      text: 'Muita gente sente isso — e se cala por medo de ser julgada.',
    },
  ],

  /** Caminho em 3 passos proposto pelo livro (validar com a estrutura real). */
  steps: [
    { title: 'Entender', text: 'O que é o transtorno de personalidade narcisista, com base técnica e sem rótulos.' },
    { title: 'Nomear', text: 'Reconhecer os padrões de relação que confundem e o efeito que eles têm em você.' },
    { title: 'Reconstruir', text: 'Voltar a confiar no que você sente e pensar em limites possíveis, no seu ritmo.' },
  ],

  /** Comparação: informação solta × o livro. */
  compare: {
    without: [
      'Rótulos usados como ofensa',
      'Listas para “identificar” narcisistas',
      'Conteúdo que alimenta medo ou raiva',
      'Pouca ou nenhuma base técnica',
    ],
    with: [
      'Explicação técnica em linguagem simples',
      'Foco no que você pode compreender e cuidar',
      'Sem sensacionalismo nem promessas milagrosas',
      'Escrito por uma psicóloga com registro no CRP',
    ],
  },

  /** Oferta: só valores verificados. */
  installments: '[[ou 00x de R$ 0,00 no cartão]]',
  payments: 'Cartão de crédito e PIX, pela Hotmart. [[Confirmar opções e parcelamento.]]',

  pains: [
    'Você sai das conversas sentindo que a culpa é sempre sua — mesmo quando não entende bem por quê.',
    'Suas percepções são questionadas com tanta frequência que você passou a duvidar da própria memória.',
    'Momentos de carinho e de frieza se alternam, e você vive tentando adivinhar qual deles virá.',
    'Você já pesquisou muito sobre narcisismo, mas encontrou mais rótulos e frases de efeito do que respostas.',
  ],
  painsNote:
    'Reconhecer situações assim não é um diagnóstico — de você ou de ninguém. É um ponto de partida para entender o que está acontecendo.',

  benefits: [
    {
      title: 'Entender com base técnica',
      text: 'O que é — e o que não é — o transtorno de personalidade narcisista, explicado sem jargão e sem sensacionalismo.',
    },
    {
      title: 'Nomear o que confunde',
      text: 'Elementos para reconhecer padrões de relação que desgastam e que, muitas vezes, passam despercebidos.',
    },
    {
      title: 'Recuperar a sua perspectiva',
      text: 'Reflexões para voltar a confiar no que você percebe e sente, no seu ritmo.',
    },
    {
      title: 'Pensar em limites possíveis',
      text: 'Caminhos para refletir sobre limites e cuidado de si, respeitando a sua realidade.',
    },
  ],

  chapters: [
    '[[Capítulo 1 — título]]',
    '[[Capítulo 2 — título]]',
    '[[Capítulo 3 — título]]',
    '[[Capítulo 4 — título]]',
    '[[Capítulo 5 — título]]',
  ],

  forWho: [
    'Convive ou conviveu com alguém com traços narcisistas — na família, no relacionamento ou no trabalho.',
    'Quer entender o transtorno com informação confiável, escrita por uma psicóloga.',
    'Busca um material para apoiar o seu processo, dentro ou fora da terapia.',
  ],
  notForWho: [
    'Procura uma fórmula para “diagnosticar” outra pessoa.',
    'Espera soluções imediatas ou resultados garantidos.',
    'Está em situação de risco agora — nesse caso, procure ajuda imediata (veja os contatos no fim da página).',
  ],

  authorBio:
    'Tatiane Cori é psicóloga e atende online, em terapia individual e em mentoria com terapia em grupo, pessoas no Brasil e brasileiros no exterior. [[Uma ou duas frases sobre a experiência dela com o tema do livro.]]',

  /** Perguntas frequentes — cada uma responde a uma objeção comum de quem está decidindo. */
  faq: [
    {
      q: 'Já li muita coisa sobre narcisismo na internet. O que este livro tem de diferente?',
      a: 'Ele reúne em um só lugar uma explicação organizada, escrita por uma psicóloga, sem frases de efeito nem rótulos usados como ofensa. A proposta é compreender — não alimentar a raiva ou o medo.',
    },
    {
      q: 'Ler o livro substitui a terapia?',
      a: 'Não. O livro é informativo e pode complementar um processo terapêutico, mas não substitui acompanhamento psicológico. Se você sentir que precisa de apoio individual, a terapia online com a autora é uma possibilidade.',
    },
    {
      q: 'O livro vai me ajudar a descobrir se alguém é narcisista?',
      a: 'O diagnóstico de transtornos de personalidade só pode ser feito por profissionais habilitados, em avaliação. O livro ajuda a entender padrões e o efeito que eles têm em você — que é onde você pode agir.',
    },
    {
      q: 'E se eu comprar e perceber que não é para mim?',
      a: 'Compras feitas pela internet têm direito de arrependimento de 7 dias (Código de Defesa do Consumidor, art. 49). Pela Hotmart, você pede o reembolso dentro do prazo de garantia, sem precisar justificar.',
    },
    {
      q: 'Como recebo o livro?',
      a: '[[Após a confirmação do pagamento, o acesso chega no e-mail cadastrado na Hotmart — confirmar formato e forma de entrega.]]',
    },
    {
      q: 'Quais são as formas de pagamento?',
      a: 'As disponíveis no checkout da Hotmart, como cartão de crédito e PIX. [[Confirmar opções habilitadas e parcelamento.]]',
    },
    {
      q: 'Moro fora do Brasil. Posso comprar?',
      a: 'A Hotmart aceita compras de outros países com cartão internacional. [[Confirmar se a venda internacional está habilitada para este produto.]]',
    },
    {
      q: 'A compra é discreta?',
      a: 'Sim. A compra e o acesso ficam vinculados apenas ao e-mail que você informar no checkout.',
    },
  ],
};
