import type { Book } from '../content/books';
import { plain } from '../lib/text';

/**
 * Capa do livro. Usa a imagem oficial quando disponível; caso contrário, gera uma capa
 * tipográfica provisória, claramente identificada (não é a capa real do livro).
 */
export function BookCover({ book }: { book: Book }) {
  if (book.cover?.src) {
    return (
      <img
        className="cover cover--image"
        src={book.cover.src}
        alt={book.cover.alt || `Capa do livro ${plain(book.title)}`}
        width={400}
        height={600}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <div className={`cover cover--generated cover--${book.tone ?? 'sand'}`} role="img" aria-label="Capa provisória — imagem oficial a ser fornecida">
      <span className="cover__spine" aria-hidden="true" />
      <span className="cover__title" aria-hidden="true">
        {plain(book.title)}
      </span>
      <span className="cover__author" aria-hidden="true">
        {plain(book.author)}
      </span>
      <span className="cover__flag" aria-hidden="true">
        Capa provisória
      </span>
    </div>
  );
}
