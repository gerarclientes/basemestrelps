# Base Mestre de Landing Pages

Fundação estática em Astro para criar landing pages de negócios locais e prestadores de serviços. O projeto concentra dados, identidade, WhatsApp, SEO, conteúdo e composição em arquivos previsíveis, para que uma pessoa ou outra inteligência artificial adapte a página sem espalhar informações pelos componentes.

## O que está incluído

- Três sistemas visuais sobre a mesma arquitetura:
  - `/conversao-local`: direto, técnico e orientado a solicitação de atendimento.
  - `/premium-visual`: editorial, imagético e com maior respiro.
  - `/autoridade-confianca`: institucional, criterioso e orientado a segurança.
- Componentes reutilizáveis para hero, problema, solução, serviços, processo, diferenciais, confiança, público, portfólio, localização, FAQ, CTA e rodapé.
- Ordem, presença e variação das seções configuráveis.
- Tokens globais de cor, tipografia, espaço, raio, sombra e transição.
- WhatsApp centralizado, com mensagens contextuais e fallback seguro.
- SEO, Open Graph, schema, robots e sitemap condicionados por `isDemo`.
- Menu mobile acessível, FAQ nativo, animações com redução de movimento, CTA móvel e botão flutuante.
- Conteúdo fictício centralizado, sem avaliações, números ou certificações inventadas.

## Requisitos

- Node.js 22.12 ou superior.
- npm 10 ou superior.

## Instalar e executar

```bash
npm install
npm run dev
```

O terminal exibirá o endereço local. As três rotas podem ser abertas diretamente.

## Gerar e testar o build

```bash
npm run build
npm test
```

O build estático será criado em `dist/`.

## Publicar na Vercel

1. Envie o projeto para um repositório Git.
2. Importe o repositório na Vercel.
3. A Vercel detectará Astro por meio de `vercel.json`.
4. Confirme `npm run build` como comando de build e `dist` como diretório de saída, caso a detecção automática não preencha esses campos.
5. Cadastre `PUBLIC_SITE_URL` com o domínio definitivo.
6. Antes de publicar, altere `isDemo` para `false` e revise o checklist.

## Onde alterar cada informação

| Necessidade | Arquivo principal |
| --- | --- |
| Nome, cidade, segmento, área e redes | `src/config/company.ts` |
| Número, mensagens e CTAs do WhatsApp | `src/config/whatsapp.ts` |
| Cores, fontes, raios e ritmo | `src/config/identity.ts` |
| Ordem, presença e variações das seções | `src/config/sections.ts` |
| Todos os textos e itens | `src/data/content.ts` |
| SEO de cada modelo | `src/data/sites.ts` |
| Modo demonstração e modelo principal | `src/config/project.ts` |
| Escalas e tokens globais | `src/styles/tokens.css` |
| Estruturas visuais e responsividade | `src/styles/components.css` |

## Substituir o nome da empresa

Abra `src/config/company.ts` e altere o objeto correspondente ao modelo escolhido. Para uma única página final, você pode manter apenas um objeto e remover os exemplos não utilizados depois da validação.

Campos mais importantes:

```ts
name: "Nome da Empresa",
shortName: "NE",
descriptor: "Descrição curta",
segment: "Segmento",
primaryService: "Serviço principal",
city: "Cidade",
region: "Cidade e região"
```

## Alterar o WhatsApp

Abra `src/config/whatsapp.ts` e informe DDI + DDD + número, somente com dígitos:

```ts
number: "5541999999999"
```

As mensagens são codificadas automaticamente. Enquanto o número estiver vazio, os CTAs levam ao bloco final da própria página; assim a demonstração não contém link externo falso.

Você também pode ativar ou desativar:

```ts
floatingEnabled: true,
mobileBarEnabled: true
```

## Alterar os textos

Use `src/data/content.ts`. Cada modelo possui exatamente os blocos consumidos pelos componentes. Não escreva copy dentro dos arquivos `.astro`.

O documento estratégico foi convertido na seguinte lógica:

1. Explicar o que a empresa faz e indicar a ação principal.
2. Gerar identificação com o contexto do cliente.
3. Apresentar a solução e os benefícios práticos.
4. Explicar serviços com utilidade, não como lista fria.
5. Mostrar o processo para reduzir insegurança.
6. Tornar diferenciais concretos.
7. Usar apenas provas reais ou substituí-las por critérios de confiança.
8. Reduzir objeções no FAQ.
9. Encerrar com um próximo passo específico.

## Alterar imagens

1. Salve arquivos otimizados em `public/images/`.
2. Em `src/data/content.ts`, configure o `media` da seção:

```ts
media: {
  src: "/images/hero.webp",
  alt: "Descrição objetiva da imagem",
  ratio: "landscape",
  position: "50% 35%"
}
```

Proporções disponíveis: `portrait`, `landscape` e `square`.

- O hero usa carregamento prioritário.
- Imagens abaixo da primeira dobra usam lazy loading.
- Largura e altura são declaradas para reduzir layout shift.
- `object-fit: cover` evita distorção.
- `position` ajusta o recorte sem editar a foto.

Sem `src`, o componente exibe uma composição gráfica abstrata. Isso permite apresentar uma página visualmente completa mesmo quando a empresa ainda não forneceu fotos.

## Alterar cores

Abra `src/config/identity.ts` e altere somente o conjunto de cores do modelo:

```ts
colors: {
  primary: "#...",
  primaryContrast: "#...",
  secondary: "#...",
  accent: "#...",
  background: "#...",
  surface: "#...",
  surfaceAlt: "#...",
  text: "#...",
  textMuted: "#...",
  border: "#..."
}
```

Os componentes não dependem de hexadecimais repetidos. Revise contraste de texto, botão, foco e superfícies depois da troca.

## Alterar fontes

Opção rápida: altere os stacks em `src/config/identity.ts`.

```ts
fonts: {
  heading: '"Sua Fonte", Georgia, serif',
  body: '"Sua Fonte de Texto", Arial, sans-serif',
  accent: '"Sua Fonte de Destaque", serif'
}
```

Opção recomendada para produção:

1. Coloque arquivos `.woff2` em `public/fonts/`.
2. Registre as famílias com `@font-face` no início de `src/styles/tokens.css`.
3. Use `font-display: swap`.
4. Atualize apenas os três tokens em `identity.ts`.

`heading` altera todos os títulos. `body` altera parágrafos, menus, botões e microtextos. `accent` altera tags, números e pequenos destaques.

## Trocar o modelo principal

Em `src/config/project.ts`:

```ts
activeModel: "local" // "premium" ou "authority"
```

A rota `/` redireciona para o modelo escolhido. Para uma entrega definitiva, remova as páginas demonstrativas não utilizadas e mantenha somente a rota final desejada.

## Ativar, desativar e reordenar seções

Use `src/config/sections.ts`.

Desativar:

```ts
enabled: {
  ...allEnabled,
  portfolio: false,
  audience: false
}
```

Reordenar:

```ts
order: ["hero", "services", "process", "trust", "faq", "cta"]
```

Mudar composição:

```ts
variants: {
  hero: "centered",
  services: "editorial-list",
  process: "vertical",
  cta: "inverted"
}
```

Não é necessário alterar `PageRenderer.astro` para essas mudanças.

## Variações disponíveis

- Hero: `split-right`, `split-left`, `editorial`, `centered`, `framed-media`, `no-image`.
- Serviços: `cards`, `editorial-list`, `numbered-grid`, `icons`, `horizontal-lines`, `feature-plus`.
- Processo: `horizontal`, `vertical`, `numbered`, `cards`, `progress`.
- Diferenciais: `cards`, `list`, `stats`, `comparison`, `icons`.
- Portfólio: `grid`, `mosaic`, `featured-thumbs`, `carousel`, `before-after`.
- Confiança: `commitments`, `decision-support`, `metrics`, `reviews`, `projects`.
- CTA: `band`, `split`, `centered-block`, `with-media`, `inverted`.

Nem toda variação exige markup exclusivo: algumas compartilham semântica e mudam ritmo, grid e hierarquia; as variações demonstradas nos três modelos possuem diferenças estruturais claras.

## Configurar SEO e retirar o noindex

1. Defina o domínio real em `src/config/project.ts` e em `PUBLIC_SITE_URL`.
2. Revise `title`, `description`, `canonical`, `ogImage` e `schemaType` em `src/data/sites.ts`.
3. Preencha cidade, serviço, endereço e WhatsApp reais.
4. Altere:

```ts
isDemo: false
```

Com `isDemo: true`:

- cada página recebe `noindex, nofollow`;
- `robots.txt` bloqueia rastreamento;
- o sitemap permanece vazio.

Com `isDemo: false`:

- as páginas recebem `index, follow`;
- `robots.txt` permite rastreamento;
- o sitemap inclui o modelo ativo.

## Revisar antes de publicar

1. Execute `npm test`.
2. Percorra `CHECKLIST.md`.
3. Teste todos os CTAs e links externos.
4. Confirme que não restou conteúdo fictício ou da empresa anterior.
5. Revise a página em 320 px, 375 px, tablet e desktop.
6. Verifique contraste, foco por teclado e redução de movimento.
7. Só então altere `isDemo` para `false`.

## Estrutura resumida

```text
src/
  components/      componentes e seções
  config/          empresa, identidade, WhatsApp, SEO e composição
  data/            copy centralizada
  layouts/         head, schema, header e recursos globais
  lib/             WhatsApp e tokens
  pages/           três demonstrações, robots e sitemap
  scripts/         menu, animações e carrossel
  styles/          tokens, base e sistemas visuais
  types/           contratos TypeScript
public/
  fonts/
  images/
tests/
```
