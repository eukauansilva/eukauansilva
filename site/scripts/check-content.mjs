// Lista todos os marcadores provisórios [[...]] do conteúdo.
// Sai com código 1 enquanto houver marcadores — use antes de publicar (ex.: em CI).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dirs = ['src/content', 'src/privacy'];
const found = [];
for (const dir of dirs) {
  let files = [];
  try { files = readdirSync(dir); } catch { continue; }
  for (const f of files) {
    const path = join(dir, f);
    readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
      for (const m of line.matchAll(/\[\[(.+?)\]\]/g)) found.push(`${path}:${i + 1}  ${m[1]}`);
    });
  }
}
// Campos vazios que precisam ser preenchidos (não são marcadores, mas impedem links).
const site = readFileSync('src/content/site.ts', 'utf8');
for (const key of ['email', 'whatsapp']) {
  if (new RegExp(`\\n  ${key}: '',`).test(site)) found.push(`src/content/site.ts  contact.${key} vazio`);
}
const booksSrc = readFileSync('src/content/books.ts', 'utf8');
const noStore = (booksSrc.match(/stores: \[\],/g) || []).length;
if (noStore) found.push(`src/content/books.ts  ${noStore} livro(s) sem link de compra verificado (stores vazio)`);
if (/links: \[\] as Link\[\]/.test(site)) found.push('src/content/site.ts  about.links vazio (opcional: Lattes, LinkedIn)');
if (/social: \[\] as Link\[\]/.test(site)) found.push('src/content/site.ts  contact.social vazio (opcional)');

const livroSrc = readFileSync('src/content/livro.ts', 'utf8');
if (/hotmartUrl: '',/.test(livroSrc)) found.push('src/content/livro.ts  hotmartUrl vazio — o botão de compra ainda não leva à Hotmart');
if (/reviewed: false/.test(livroSrc)) found.push('src/content/livro.ts  copy da página do livro ainda não revisada pela autora (reviewed: false)');

if (found.length) {
  console.log(`\n${found.length} item(ns) de conteúdo a confirmar:\n`);
  console.log(found.map((l) => '  • ' + l).join('\n'));
  console.log('\nSubstitua por informações verificadas antes de publicar.\n');
  process.exit(1);
}
console.log('Nenhum marcador provisório encontrado.');
