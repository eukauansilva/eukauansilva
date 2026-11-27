# Site profissional de psicologia

Site institucional para uma/um profissional de psicologia, voltado a pessoas no Brasil e a brasileiros que vivem no exterior. Ele tem seis seções: **Início, Sobre mim, Projetos, Mentoria, Contato e Loja**. Há também uma página de **Política de Privacidade** baseada na LGPD.

> **Estado atual: não está pronto para publicação.** Nenhum dado profissional foi fornecido, e nada foi inventado.
> Todos os fatos (nome, CRP, formação, abordagem, projetos, mentoria, livros, contatos) aparecem como
> marcadores <mark>tracejados</mark> na página. Execute `npm run check:content` para listá-los.

## Como executar

Requisito: Node.js 20 ou superior (testado com Node 22).

```bash
cd site
npm install
npm run dev            # servidor de desenvolvimento
npm run build          # verificação de tipos + build de produção em dist/
npm run preview        # serve o build de produção localmente
npm run check:content  # lista os itens provisórios (sai com erro enquanto houver algum)
```

O conteúdo de `dist/` é estático. Pode ser publicado em qualquer hospedagem estática (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Como `base: './'`, ele também funciona dentro de uma subpasta.

### Formulário de contato

O formulário envia uma requisição `POST` com JSON para o endereço definido em `VITE_CONTACT_ENDPOINT`. Esse valor precisa estar definido no momento do build. Veja `.env.example`.

- **Sem a variável:** o formulário valida os campos, mas **não envia nada**. Ele informa ao visitante que o envio não está configurado e indica os canais diretos. Nenhuma mensagem de sucesso falsa é exibida.
- **Com a variável:** a mensagem de sucesso só aparece quando o servidor responde com status 2xx. Em caso de erro, o site informa a falha e mantém os dados preenchidos.
- O formato é compatível com serviços como o Formspree ou com uma função serverless própria. Escolha o provedor e registre-o na Política de Privacidade (operador, local de armazenamento, prazo de retenção).

## Onde editar o conteúdo

| Arquivo | O que contém |
|---|---|
| `src/content/site.ts` | Perfil, textos do topo, Sobre mim, projetos, mentoria, contatos e navegação |
| `src/content/books.ts` | Livros autorais e recomendados, capas e lojas |
| `src/privacy/PrivacyPage.tsx` | Modelo de Política de Privacidade, que precisa de revisão jurídica |
| `index.html` / `politica-de-privacidade.html` | `<title>` e meta descrição (trocar "Nome Sobrenome") |
| `public/` | Retrato (`profile.portrait`) e capas oficiais (`cover.src`) |

Regras para o conteúdo:

- Texto entre `[[colchetes duplos]]` é provisório. Ele aparece destacado na página, e uma faixa no topo avisa que a versão é de desenvolvimento. A faixa some sozinha quando não restar nenhum marcador.
- URLs vazias (`''`) não geram links. Preencha apenas com destinos verificados.
- Na loja, só há botão de compra quando o livro tem `stores` preenchido, e só há preço quando `price` é informado. Não existe carrinho nem checkout simulado.
- Não publique depoimentos, resultados ou promessas. O código de ética profissional e as normas de publicidade do CFP restringem esse tipo de conteúdo.

### Informações que a/o profissional precisa fornecer

1. Nome, forma de tratamento (psicóloga/psicólogo), número do CRP e região.
2. Biografia, formação, pós-graduação, abordagem e áreas de atuação.
3. Modalidade de atendimento (online e/ou presencial), cidade e forma de agendamento.
4. **Atendimento a brasileiros no exterior:** confirmar se é oferecido e em que condições. É preciso verificar as normas vigentes do CFP sobre serviços mediados por tecnologia (incluindo o cadastro exigido para atendimento online) e a legislação do país de residência da pessoa atendida. O site não afirma que esse atendimento existe.
5. Projetos: título, tipo, ano, status, descrição e link (opcional).
6. Mentoria: nome, público, objetivo, temas, formato, duração, requisitos, valor ou forma de inscrição, e o caráter da atividade (educativa ou de desenvolvimento profissional).
7. Livros: título, autoria, sinopse aprovada, editora, ano, capa oficial e links de compra verificados. Informar se algum link é de afiliado.
8. Contatos: e-mail profissional, WhatsApp no formato internacional, redes sociais, link de agendamento (se houver) e prazo de resposta.
9. Retrato profissional aprovado, se desejado. Sem ele, o topo mostra uma composição gráfica abstrata, e nenhuma foto gerada é apresentada como sendo a/o profissional.
10. Revisão jurídica da Política de Privacidade (base legal, operador, retenção, transferência internacional).

## Decisões de projeto

**Stack.** O repositório não tinha nenhum código, apenas o README do perfil do GitHub, que foi mantido intacto. O site fica isolado na pasta `site/` e usa Vite, React 19, TypeScript, Motion for React (`motion/react`) e CSS puro com tokens.

**Direção de arte.** O estilo é editorial, quente e contido:
- Cores: fundo marfim (`#f7f3ec`), areia, taupe, acento oliva dessaturado (`#5b6448` / `#454c36`) e texto em marrom profundo (`#2a2420`).
- A Mentoria usa uma superfície escura (`#24201c`). Isso a diferencia visualmente da clínica e do restante do site.
- Tipografia: Fraunces (serifada variável, eixo SOFT) nos títulos e Instrument Sans no texto corrido. As duas fontes têm licença OFL e são servidas pelo próprio site, sem requisições a terceiros.
- Elementos gráficos: arco como moldura do retrato, linhas orgânicas, textura de papel em SVG inline e numeração editorial das seções.
- Não há cérebros, quebra-cabeças, cruzes médicas, gradientes chamativos nem glassmorphism.

**Arquitetura da informação.** Página única com âncoras, na ordem da navegação pedida. Os elementos de cada seção:
- **Início:** título, introdução, duas ações e dados rápidos.
- **Sobre mim:** citação, biografia, credenciais, áreas de atuação e o bloco "Onde atendo" (Brasil e exterior).
- **Projetos:** um projeto em destaque e os demais em um índice numerado. O layout funciona com um ou com muitos projetos.
- **Mentoria:** estrutura em sete itens, aviso de que mentoria não é psicoterapia, e um CTA que já pré-seleciona "Mentoria" no formulário.
- **Contato:** canais, o que acontece depois do envio, aviso de emergência (CVV 188 e SAMU 192; no exterior, o serviço local) e o formulário.
- **Loja:** "Estante" com abas para livros autorais e recomendados, com selos distintos e capas provisórias identificadas como tais.

**Movimento (`src/motion/tokens.ts`).** Um único vocabulário de movimento:
- Curva desacelerada `[0.22, 1, 0.36, 1]`.
- Durações de 0,2 s (feedback), 0,45 s (troca de estado) e 0,8 s (entrada).
- Deslocamentos de 8 a 18 px e escalonamento de 70 ms entre itens.

Onde o movimento é usado:
- Revelação do título por máscara.
- Abertura do retrato via `clip-path`.
- Linhas desenhadas com `pathLength`.
- Um único parallax leve no topo (`useScroll` + `useTransform`).
- Revelações das seções, uma vez cada, com `whileInView`.
- Indicador da navegação e pílula das abas com `layoutId`.
- Troca de abas com `AnimatePresence mode="wait"`.
- Elevação sutil das capas e entrada escalonada do menu móvel.

O que foi evitado: não há scroll-jacking, intro obrigatória, molas exageradas nem conteúdo que dependa de hover. `MotionConfig reducedMotion="user"` e `useReducedMotion` fazem com que, com movimento reduzido ativado, o conteúdo apareça já visível e sem transformações.

> O site motion.dev não estava acessível no ambiente de desenvolvimento (DNS bloqueado). Por isso, as APIs usadas foram conferidas nas definições de tipos do pacote instalado (`motion@14`), e não na documentação online.

## Verificações realizadas

Os testes foram automatizados com Playwright e Chromium sobre o build de produção (`vite preview`), totalizando 30 de 30 verificações aprovadas:

- **Navegação desktop:** cada link rola até a seção correta e atualiza o estado ativo (`aria-current`).
- **Menu móvel:** abre e fecha, leva o foco para dentro, fecha com Esc e devolve o foco ao botão. Os links navegam e levam o foco para a seção.
- **Abas da loja:** funcionam com clique e com as setas do teclado. Os recomendados aparecem rotulados como tal, e não há botões de compra nem preços sem dados verificados.
- **Formulário:**
  - Ao enviar vazio, mostra um resumo de erros com foco e `aria-invalid` nos campos.
  - O campo de país aparece condicionalmente.
  - Sem endpoint configurado, informa que nada foi enviado.
  - Com endpoint simulado: HTTP 200 mostra o estado de carregamento e a confirmação; HTTP 500 mostra o erro e preserva os dados.
- **CTA da mentoria:** pré-seleciona o assunto do formulário.
- **axe-core 4** (WCAG 2.0/2.1/2.2 A e AA, mais boas práticas): **0 violações** na página principal e na política de privacidade.
- **Responsividade:** nenhuma rolagem horizontal em 320, 390, 768, 1024 e 1440 px. As capturas em 390 e 1440 px foram revisadas visualmente.
- **Movimento reduzido:** todo o conteúdo fica visível imediatamente (opacidade 1) sem rolar a página.
- **Desempenho (medição local):** LCP de cerca de 0,12 s no desktop e de cerca de 0,68 s no mobile com CPU 4× mais lenta e rede limitada. CLS de 0,02 a 0,04. Transferência total de cerca de 300 KB: cerca de 132 KB de JS gzip (React e Motion), 7 KB de CSS e o restante, fontes.
- **Erros de runtime no console:** nenhum.

Contrastes calculados (WCAG): texto principal 13,8:1, texto secundário 7,5:1, acento 5,7:1, botão 8,1:1, textos da seção escura 7,6 a 13,2:1 e mensagens de erro 5,6:1.

## Limitações conhecidas

- **Renderização no cliente:** o HTML inicial é vazio até o JavaScript carregar. O Google indexa páginas renderizadas em JS, mas pré-renderizar (SSG) melhoraria o SEO e o resultado sem JS.
- **Formulário:** não funciona sem `VITE_CONTACT_ENDPOINT` e um provedor configurado. A proteção anti-spam é só um honeypot, e um provedor com captcha ou limite de taxa pode ser necessário.
- **Leitores de tela:** as verificações de acessibilidade são automáticas. Recomenda-se um teste manual com NVDA/VoiceOver.
- **Publicação:** não há deploy nem domínio configurados.
- **Requisitos legais:** as normas do CFP e as questões jurisdicionais do atendimento internacional precisam ser confirmadas pela/o profissional antes da publicação.
