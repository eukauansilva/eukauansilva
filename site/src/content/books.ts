/**
 * CATÁLOGO DE LIVROS
 *
 * - `authored`: livros escritos ou coescritos pela/o profissional.
 * - `recommended`: livros de outras autoras e autores indicados pela/o profissional.
 *
 * Regras:
 * - Não preencha `price` a menos que o valor seja verificado e mantido atualizado.
 * - `stores` só deve conter destinos de compra verificados. Sem lojas, o card mostra
 *   "Link de compra a confirmar" — nunca um botão falso.
 * - `cover.src` deve apontar para a imagem oficial da capa (ex.: /capas/titulo.webp em `public/`).
 *   Sem capa, o site gera uma capa tipográfica provisória, identificada como tal.
 */

export type Store = { label: string; href: string };

export type Book = {
  id: string;
  category: 'authored' | 'recommended';
  title: string;
  author: string;
  description: string;
  publisher?: string;
  year?: string;
  price?: string;
  cover?: { src: string; alt: string };
  stores: Store[];
  /** Texto exibido enquanto não houver link de compra verificado. */
  storeHint?: string;
  /** Página dedicada ao livro (landing page). */
  page?: string;
  /** Tom da capa provisória (apenas visual). */
  tone?: 'sand' | 'olive' | 'clay' | 'ink';
};

export const books: Book[] = [
  {
    id: 'autoral-1',
    category: 'authored',
    title: '[[Título do livro]]',
    author: 'Tatiane Cori',
    description: '[[Sinopse curta, em duas ou três frases.]]',
    publisher: '[[Editora ou publicação independente]]',
    year: '[[Ano]]',
    /** Venda pela Hotmart: preencha com o link do produto, ex.: [{ label: 'Hotmart', href: 'https://pay.hotmart.com/...' }]. */
    stores: [],
    storeHint: 'Venda pela Hotmart — [[link a confirmar]]',
    /** Página de venda do livro neste site. */
    page: 'livro.html',
    tone: 'olive',
  },
  {
    id: 'recomendado-1',
    category: 'recommended',
    title: '[[Título recomendado]]',
    author: '[[Autora ou autor]]',
    description: '[[Por que este livro é recomendado — nas palavras da/o profissional.]]',
    stores: [],
    tone: 'sand',
  },
  {
    id: 'recomendado-2',
    category: 'recommended',
    title: '[[Título recomendado]]',
    author: '[[Autora ou autor]]',
    description: '[[Por que este livro é recomendado.]]',
    stores: [],
    tone: 'ink',
  },
  {
    id: 'recomendado-3',
    category: 'recommended',
    title: '[[Título recomendado]]',
    author: '[[Autora ou autor]]',
    description: '[[Por que este livro é recomendado.]]',
    stores: [],
    tone: 'olive',
  },
];

export const shop = {
  intro:
    'O livro que escrevi e leituras que recomendo. O livro autoral é vendido pela Hotmart; os demais, nas lojas indicadas em cada título.',
  disclosure:
    'As indicações de leitura têm caráter informativo e não substituem acompanhamento psicológico.',
  /** Se houver links de afiliado ou parceria comercial, isso precisa ser informado aqui. */
  affiliateNote: '[[Informar se algum link de compra é de afiliado ou parceria comercial.]]',
};
