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

### Formulário de contato (WhatsApp ou e-mail)

Todo agendamento começa pelo formulário. A pessoa escolhe como quer continuar a conversa:

- **WhatsApp (padrão):** o site monta uma mensagem com nome, e-mail, onde mora, assunto e mensagem, e abre o WhatsApp da profissional (`wa.me/5511964225900`) com tudo preenchido. **Nada é enviado pelo site:** a mensagem só segue quando a pessoa toca em enviar, e a tela diz isso. Não precisa de servidor nem de configuração.
- **E-mail:** o formulário faz um `POST` em JSON para o endereço definido em `VITE_CONTACT_ENDPOINT`, e esse serviço entrega a mensagem no e-mail da profissional. Sem essa variável, o site informa que o envio por e-mail não está disponível e oferece continuar pelo WhatsApp. A tela só confirma o envio quando o servidor responde 2xx.

#### Como ativar o envio por e-mail (Formspree, cerca de 5 minutos)

1. Crie uma conta em https://formspree.io usando o **e-mail profissional** que deve receber as mensagens. O plano gratuito atende a cerca de 50 envios por mês.
2. Crie um formulário ("New form"). O Formspree gera um endereço como `https://formspree.io/f/abcdwxyz`.
3. Em **Settings → Domains**, restrinja o formulário ao domínio do site (proteção contra uso indevido).
4. Configure a variável no build, localmente em `site/.env` ou nas variáveis de ambiente da hospedagem (Netlify, Vercel e outras):

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/abcdwxyz
```

5. Gere o build de novo (`npm run build`) e faça um envio de teste. O Formspree pede uma confirmação no primeiro envio.

O campo `_subject` define o assunto do e-mail ("Novo contato pelo site — …"), e o campo `email` vira o "responder para". Se preferir outro serviço, troque `contact.emailProvider` em `src/content/site.ts`, porque a Política de Privacidade cita esse nome.

## Página de venda do livro (`livro.html`)

É uma landing page dedicada ao livro autoral, sobre o transtorno de personalidade narcisista. O conteúdo fica em `src/content/livro.ts`, a página em `src/livro/LivroPage.tsx` e os estilos em `src/styles/livro.css`. O site leva até ela por "Conhecer o livro", em "Com o que trabalho" e na Estante.

A estrutura segue a lógica de venda, respondendo às objeções sem pressionar:

1. Promessa clara.
2. Identificação, com situações reconhecíveis e o aviso de que isso não é diagnóstico.
3. Benefícios.
4. Sumário.
5. Para quem é e para quem não é. O filtro honesto aumenta a confiança.
6. Autora, com CRP.
7. Perguntas frequentes, que respondem às objeções: "já li na internet", "substitui terapia?", "serve para diagnosticar alguém?", "e se eu não gostar?", entrega, pagamento, exterior e discrição.
8. Garantia de 7 dias (direito de arrependimento, CDC, art. 49) e chamada final.
9. Contatos de segurança: 190, 180 e CVV 188.

O que ficou de fora de propósito:
- **Sem promessa de cura ou de resultado.**
- **Sem depoimentos:** o CFP restringe o uso de depoimentos na publicidade de psicólogos. Confirme com o CRP antes de incluir qualquer avaliação de leitores.
- **Sem escassez falsa ou contagem regressiva.**
- **Sem incentivo a "diagnosticar" outras pessoas.**

**Antes de publicar:**
- Preencha `hotmartUrl`. Sem ele, não aparece botão de compra, só um marcador.
- Preencha título, preço, formato, páginas, sumário e a capa (`cover.src`).
- Peça à autora para revisar a copy com o conteúdo real do livro e só então marque `reviewed: true`. Enquanto isso, uma faixa "Copy a revisar" aparece na página e o `check:content` acusa a pendência.
- A copy foi escrita para quem **convive ou conviveu com alguém com traços narcisistas**. Se o público do livro for outro, ajuste.

## Onde editar o conteúdo

| Arquivo | O que contém |
|---|---|
| `src/content/site.ts` | Perfil, textos do topo, Sobre mim, projetos, mentoria, contatos e navegação |
| `about.photo` em `src/content/site.ts` | Foto da profissional na seção Sobre mim: coloque o retrato em `public/fotos/` e preencha `src` e `alt`. Sem foto, aparece um quadro reservado em arco. |
| `src/content/books.ts` | Livros autorais e recomendados, capas e lojas |
| `src/privacy/PrivacyPage.tsx` | Modelo de Política de Privacidade, que precisa de revisão jurídica |
| `index.html` / `politica-de-privacidade.html` | `<title>` e meta descrição (trocar "Nome Sobrenome") |
| `public/` | Retrato (`profile.portrait`), capas oficiais (`cover.src`), logo em `public/marca/` e favicon |
| `public/fotos/` + `photos` e `projects[].image` em `src/content/site.ts` | Fotos **ilustrativas geradas por IA no Canva** (topo, três projetos e bloco final), sem pessoas. Não retratam a/o profissional, o consultório real nem os projetos reais: substitua por fotos próprias antes de publicar. A legenda do topo avisa que a foto é ilustrativa. |
| `src/components/Illustrations.tsx` | Diagrama em SVG da Mentoria (degraus numerados). |

Regras para o conteúdo:

- Texto entre `[[colchetes duplos]]` é provisório. Ele aparece destacado na página, e uma faixa no topo avisa que a versão é de desenvolvimento. A faixa some sozinha quando não restar nenhum marcador.
- URLs vazias (`''`) não geram links. Preencha apenas com destinos verificados.
- Na loja, só há botão de compra quando o livro tem `stores` preenchido, e só há preço quando `price` é informado. Não existe carrinho nem checkout simulado.
- Não publique depoimentos, resultados ou promessas. O código de ética profissional e as normas de publicidade do CFP restringem esse tipo de conteúdo.

### Informações já confirmadas (Tatiane Cori)

- **Nome:** Tatiane Cori, psicóloga.
- **Terapia online individual.**
- **Mentoria online com terapia em grupo:** 12 sessões ao longo de 3 meses, com várias formas de pagamento.
- **Livro autoral** vendido pela Hotmart.
- **Canal no YouTube de Tarot Terapêutico** (em crescimento), apresentado em Projetos como trabalho **separado** da atuação como psicóloga.

> **Atenção, ética profissional:** o Código de Ética Profissional do Psicólogo veda vincular o título de psicóloga a serviços cujas técnicas não sejam reconhecidas pela Psicologia. O Tarot não é uma técnica psicológica. Por isso, o site mostra o canal separado dos serviços, com o aviso "é um trabalho independente da atuação como psicóloga e não constitui atendimento psicológico". Recomenda-se que a profissional confirme com o CRP de sua região se e como o canal pode aparecer no mesmo site.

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

**Stack.** O repositório não tinha nenhum código, apenas o README do perfil do GitHub, que foi mantido intacto. O site fica isolado na pasta `site/` e usa Vite, React 19, TypeScript, Motion for React (`motion/react`), Lenis (rolagem suave) e CSS puro com tokens.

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

**Movimento.** A linguagem de movimento foi adaptada do site de referência forgeautomotive.co.uk. Analisei o código e capturas reais dele. A referência usa GSAP, ScrollTrigger, SplitText e Lenis. Aqui, os mesmos efeitos foram refeitos com Motion e Lenis, sem copiar visual, textos ou imagens. Tokens em `src/motion/tokens.ts`; peças em `src/motion/`; estilos em `src/styles/motion.css`.

| Efeito da referência | Onde está aqui | Como |
|---|---|---|
| Rolagem suave com inércia (Lenis, `lerp 0.09`) | Página toda | `SmoothScroll.tsx`. Só na roda do mouse e no trackpad (o toque continua nativo). Links internos rolam suavemente e levam o foco ao destino. |
| Abertura: frase letra a letra saindo do desfoque, linha de progresso, cortina que sobe | Primeira visita | `Intro.tsx`. Cerca de 2,4 s no total, uma vez por sessão. Pode ser pulada com clique, tecla ou rolagem. |
| Títulos palavra a palavra (máscara + desfoque) | Topo e títulos das seções | `SplitWords` em `SplitText.tsx`. A frase completa continua no DOM. |
| Texto que "acende" com a rolagem (palavras de 18% para 100%) | Frase-síntese em Sobre mim | `ScrollFill` em `SplitText.tsx`. A frase também existe em texto oculto para leitores de tela. |
| Linha de progresso no pé da tela | Página toda | `ScrollProgress.tsx` |
| Sequência fixada com contador "01 / 03" e troca com desfoque | Projetos (desktop) | `ProjectsPinned` em `Projects.tsx`. No celular, a seção vira uma lista editorial. |
| Cartão que se expande até as bordas | Fundo escuro da Mentoria | `clip-path` controlado pela rolagem |
| Tipografia gigante que assenta com a rolagem | Novo bloco final "Quando fizer sentido, estou por aqui." | `Closing.tsx` |
| Parallax e esmaecimento ao sair do topo | Topo | `useScroll` + `useTransform` (apenas transform e opacity) |
| Botões com marcas no topo e na base | Todos os botões | CSS. O hover que estende as marcas é dedução minha: a referência só mostra as marcas paradas. |

O que foi adaptado em relação à referência:
- A abertura dela é uma tela de consentimento de cookies obrigatória. Este site não usa cookies de análise, então a abertura daqui é curta, pode ser pulada e não bloqueia nada.
- Com "reduzir movimento" ativado: não há abertura nem rolagem suave, os projetos aparecem em lista e todo o texto aparece já visível.
- O hover só é aplicado em dispositivos com mouse, para que estados de hover não fiquem presos em telas de toque.

**Direção de arte "revista de papel"** (refino com base na skill `emil-design-eng`):
- **Topo:** a foto cobre a seção inteira, com um véu claro para a leitura, e o texto fica centralizado. Ao rolar, o texto sobe e desaparece e a foto esmaece junto (sem zoom), enquanto a seção seguinte sobe por cima. Usa só `opacity` e `transform`, medidos pela rolagem da página. Cabe na primeira tela de 1024×768 a 1920×1080.
- **Projetos:** foto encostada na borda, com quase a altura da tela, e contador grande (momento de assinatura nº 2).
- **Capítulos de cor:** marfim, papel (Sobre), escuro (Mentoria), sálvia (Contato), marfim (Estante) e a foto de ponta a ponta no fechamento.
- **Cabeçalhos:** rubrica discreta (sem "0X ——"), duas escalas de título, e revelação palavra a palavra só nos títulos-chave.
- **Movimento com hierarquia:** uma entrada por bloco, e o texto corrido não anima. A interface fica abaixo de 300 ms (indicador da navegação e abas em 220 ms; troca de abas é um crossfade de 150 ms, porque também é acionada pelo teclado). Duas curvas: `cubic-bezier(0.23,1,0.32,1)` para interface e `cubic-bezier(0.77,0,0.175,1)` para movimento em tela.
- **Acabamento:** tudo que é pressionável afunda (`scale(0.97)`, 160 ms). O hover só vale para mouse ou trackpad (`(hover: hover) and (pointer: fine)`). As capas da Estante se inclinam com mola seguindo o ponteiro. O formulário usa campos de linha, sem caixa.
- **Modo de apresentação:** o botão "Ver sem destaques" no aviso de desenvolvimento (ou `?apresentacao` na URL) mostra os marcadores provisórios como texto comum, só para avaliar o design. O padrão continua destacado.

> As APIs do Motion foram conferidas nas definições de tipos do pacote instalado (`motion@14`).

## SEO e Google Search Console

### Como o SEO funciona neste projeto

- **HTML pré-renderizado no build.** O `npm run build` gera as três páginas com o conteúdo já no HTML (sem depender de JavaScript para ser lido). O fluxo é: build do cliente (Vite), build SSR de `src/entry-server.tsx` e, por fim, `scripts/seo-build.mjs`, que injeta o HTML de cada página em `<div id="root">`. No navegador, o React substitui esse HTML pela versão interativa (CLS medido: 0).
- **Metadados por página** ficam no `<head>` de `index.html`, `livro.html` e `politica-de-privacidade.html`: `title`, `description`, Open Graph e `twitter:card`.
- **Inseridos no build, e só com o domínio definido:** `canonical`, `og:url`, `og:image` (imagens em `public/og/`, 1200×630), `sitemap.xml` e o JSON-LD.
- **`robots.txt`** é sempre gerado (`Allow: /`). Ele só cita o sitemap quando o domínio está definido.
- **A política de privacidade** é indexável, mas fica fora do sitemap de propósito, porque não é uma página de entrada.

### Variáveis do build (configure na hospedagem)

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `SITE_URL` | **Sim, antes de publicar** | Domínio final com `https://` e sem barra no fim, por exemplo `https://www.dominio.com.br`. Sem ela, o build avisa e não gera `canonical`, `og:url`, `og:image` nem `sitemap.xml`. |
| `CLEAN_URLS` | Não | `true` faz o canonical e o sitemap usarem `/livro` em vez de `/livro.html`. Ative só se a hospedagem servir URLs sem `.html` (Netlify, Vercel e Cloudflare Pages servem) **e** redirecionar a versão `.html`; caso contrário, deixe desligado. |
| `GOOGLE_SITE_VERIFICATION` | Não | Código da meta tag do Search Console (apenas o valor de `content`). É inserido somente na página inicial. Não é necessário se a verificação for feita por DNS. |

O domínio de produção e a hospedagem **ainda não foram definidos**. Por isso, nenhum domínio está escrito no código.

### Dados estruturados (JSON-LD)

Na página inicial são publicados apenas `Person` (nome "Tatiane Cori", profissão "Psicóloga" e foto) e `WebSite`. Não foram publicados:

- **`Book`/`Product`/`Offer`:** o título, a capa, o preço e o link da Hotmart ainda não foram confirmados. Adicione-os somente com os dados reais.
- **`LocalBusiness`/`MedicalBusiness`:** não há endereço físico. Endereço inventado viola as diretrizes do Google.
- **Avaliações:** não há avaliações reais. Além disso, o Código de Ética do CFP veda depoimentos de pacientes em publicidade.

Depois de inserir o número do CRP, ele pode entrar no `Person` (por exemplo, em `hasCredential`).

### Passo a passo no Google Search Console (após publicar)

1. **Publique** o site com `SITE_URL` definido e confira, no endereço real, `https://SEU-DOMINIO/robots.txt` e `https://SEU-DOMINIO/sitemap.xml`.
2. **Crie a propriedade** em https://search.google.com/search-console usando a conta Google da profissional.
   - **Recomendado: propriedade de Domínio.** Ela cobre `www`, sem `www`, `http` e `https`. O Google mostra um registro **TXT**, que deve ser adicionado no DNS do domínio (no registrador ou no Cloudflare). A propagação pode levar de minutos a horas.
   - **Alternativa: Prefixo do URL.** Escolha "Tag HTML", copie apenas o valor de `content`, coloque-o em `GOOGLE_SITE_VERIFICATION`, gere o build, publique e clique em "Verificar". Mantenha a variável depois: se a tag sair, a verificação cai.
3. **Envie o sitemap:** acesse **Sitemaps** e informe `sitemap.xml`. O status "Processado" pode levar alguns dias.
4. **Inspecione as URLs:** em **Inspeção de URL**, verifique `/` e `/livro.html` (ou `/livro`). Use "Testar URL publicado" e confira se a captura mostra o conteúdo. Em seguida, clique em **Solicitar indexação**.
5. **Acompanhe** os relatórios **Páginas** (indexação) e **Desempenho** depois de 1 a 2 semanas. A indexação e a posição nos resultados não são garantidas: dependem do Google.

### Perfil da Empresa no Google (Google Business Profile)

O Google exige contato presencial com clientes, seja num endereço físico ou numa área de atendimento. Um atendimento **exclusivamente online geralmente não é elegível**. Se houver consultório presencial, é possível criar o perfil com o endereço real e então adicionar `LocalBusiness` ao JSON-LD. Nunca use endereço fictício ou virtual.

### Privacidade e medição

Nenhum analytics, pixel ou gravação de sessão foi adicionado. Se a profissional quiser medir visitas no futuro, prefira uma ferramenta sem cookies (por exemplo, Plausible ou Cloudflare Web Analytics), atualize a Política de Privacidade e avalie a necessidade de consentimento antes.

### Recomendações futuras

- Preencher o CRP, o título e a capa do livro e o link da Hotmart. Depois disso, adicionar `Book` com `offers` e trocar `og-livro.jpg` pela capa.
- Se a hospedagem permitir, ativar `CLEAN_URLS` com redirecionamento 301 de `.html` → sem extensão.
- Considerar a hidratação (`hydrateRoot`) no lugar de `createRoot` quando os dados forem definitivos. Isso reaproveitaria o HTML pré-renderizado em vez de substituí-lo.
- Conteúdo novo (artigos, perguntas frequentes) só deve entrar se for escrito pela profissional e tiver valor real para quem lê, nunca para repetir palavras-chave.

## Verificações realizadas

Os testes foram automatizados com Playwright e Chromium sobre o build de produção (`vite preview`), totalizando 41 de 41 verificações aprovadas (versão com o movimento da referência):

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
- **Movimento reduzido:** todo o conteúdo fica visível imediatamente (opacidade 1) sem rolar a página. Não há abertura, a fixação dos projetos é desligada e o Lenis fica inativo.
- **Abertura:** aparece na primeira visita com o conteúdo já no DOM por baixo, um clique pula, não se repete na mesma sessão e termina sozinha em menos de 3 s.
- **Projetos fixados:** a rolagem troca 01 → 02 → 03, e todos os projetos continuam no DOM.
- **axe e a frase que "acende":** as palavras ainda apagadas (18%) foram excluídas da checagem de contraste do axe. Isso é intencional: o texto fica totalmente aceso antes de chegar ao meio da tela, e a frase completa existe em texto oculto para leitores de tela.
- **Desempenho (medição local, após o refino visual):** LCP de cerca de 0,18 s no desktop (foto do topo) e de cerca de 0,7 s no mobile lento; CLS 0. Antes: LCP de cerca de 0,13 s no desktop e de cerca de 0,74 s no mobile com CPU 4× mais lenta e rede limitada. CLS de 0,015 a 0,03. Durante o carregamento das fontes, o título do topo e o texto da abertura ficam ocultos, porque a troca de fonte quebrava as linhas de outro jeito e elevava o CLS para 0,12. Transferência total de cerca de 315 KB: cerca de 140 KB de JS gzip (React, Motion e Lenis), 8 KB de CSS e o restante, fontes.
- **Erros de runtime no console:** nenhum.
- **SEO (local, após a pré-renderização):** 44 de 44 verificações de interface aprovadas, axe sem violações na página do livro e LCP de 0,24 s no desktop e 0,85 s no mobile lento, com CLS 0. Com e sem JavaScript, cada página tem exatamente um `h1`, nenhum salto de nível de título, `header`/`nav`/`main`/`footer`, todas as imagens com `alt`, nenhuma âncora quebrada e todos os links internos com HTTP 200. Num build de teste com um domínio fictício (não publicado), o `canonical` saiu correto por página, o `sitemap.xml` era XML válido com `/` e `/livro.html` e o JSON-LD era interpretável.

Contrastes calculados (WCAG): texto principal 13,8:1, texto secundário 7,5:1, acento 5,7:1, botão 8,1:1, textos da seção escura 7,6 a 13,2:1 e mensagens de erro 5,6:1.

## Limitações conhecidas

- **Pré-renderização sem hidratação:** o HTML já vem com o conteúdo, mas o React o substitui (`createRoot`) em vez de hidratá-lo. Sem JavaScript, o texto e os links ficam legíveis, mas as animações e o formulário não funcionam.
- **Formulário:** não funciona sem `VITE_CONTACT_ENDPOINT` e um provedor configurado. A proteção anti-spam é só um honeypot, e um provedor com captcha ou limite de taxa pode ser necessário.
- **Leitores de tela:** as verificações de acessibilidade são automáticas. Recomenda-se um teste manual com NVDA/VoiceOver.
- **Publicação:** não há deploy nem domínio configurados. Sem `SITE_URL`, o build não gera `canonical` nem `sitemap.xml` (veja *SEO e Google Search Console*).
- **Requisitos legais:** as normas do CFP e as questões jurisdicionais do atendimento internacional precisam ser confirmadas pela/o profissional antes da publicação.
