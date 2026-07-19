# Checklist de publicação

## Conteúdo

- [ ] Nome, segmento, cidade e público estão corretos.
- [ ] O hero explica o que a empresa faz, para quem e qual o próximo passo.
- [ ] Serviços explicam utilidade e benefício, não apenas o nome.
- [ ] Diferenciais são concretos e relevantes para o cliente.
- [ ] Não existem promessas que a empresa não possa sustentar.
- [ ] Não existem avaliações, números, certificações, clientes ou resultados inventados.
- [ ] Perguntas do FAQ reduzem objeções reais.
- [ ] Textos são curtos o suficiente para leitura mobile.
- [ ] Não restam “Demonstração”, “Exemplo”, “a confirmar” ou conteúdo provisório.

## Identidade

- [ ] Paleta corresponde à empresa ou à referência aprovada.
- [ ] Cor principal é usada nas ações.
- [ ] Cor de destaque aparece com moderação.
- [ ] Contraste de textos e botões foi verificado.
- [ ] Fontes possuem licença e fallbacks seguros.
- [ ] Raios, bordas, sombras e espaçamentos formam um sistema consistente.
- [ ] A página não parece apenas uma troca de logo, cor e texto.

## Links

- [ ] Logo retorna à página correta.
- [ ] Âncoras do menu levam às seções certas.
- [ ] Instagram abre o perfil correto.
- [ ] Google Maps abre o local correto.
- [ ] Links externos abrem com `noopener noreferrer`.
- [ ] Não existem links vazios, falsos ou da empresa anterior.

## WhatsApp

- [ ] Número contém DDI + DDD + telefone, somente dígitos.
- [ ] CTA do header funciona.
- [ ] CTA do hero funciona.
- [ ] CTAs intermediários funcionam.
- [ ] CTA final funciona.
- [ ] Botão flutuante funciona.
- [ ] Barra fixa mobile funciona e não cobre conteúdo.
- [ ] Mensagens fazem sentido para cada contexto.
- [ ] A mensagem não contém nome ou serviço da empresa anterior.

## SEO

- [ ] `PUBLIC_SITE_URL` usa o domínio real.
- [ ] Title contém marca, serviço e cidade de forma natural.
- [ ] Meta description é específica e orientada ao próximo passo.
- [ ] Canonical aponta para a URL definitiva.
- [ ] Imagem Open Graph existe e está correta.
- [ ] Favicon foi substituído quando necessário.
- [ ] Schema usa o tipo apropriado.
- [ ] Dados do schema são reais.
- [ ] Headings seguem uma hierarquia lógica e há apenas um H1.
- [ ] `isDemo` continua `true` durante aprovação.
- [ ] `isDemo` foi alterado para `false` somente na publicação definitiva.
- [ ] `robots.txt` e `sitemap.xml` foram conferidos após a troca.

## Imagens

- [ ] Todas as imagens pertencem à empresa ou possuem uso autorizado.
- [ ] Arquivos estão em WebP, AVIF ou formato adequado.
- [ ] Imagem do hero está otimizada.
- [ ] Imagens abaixo da dobra usam lazy loading.
- [ ] Cada imagem possui alt útil ou alt vazio quando decorativa.
- [ ] Largura e altura estão definidas.
- [ ] `object-position` preserva o assunto principal.
- [ ] Retratos, paisagens e quadradas não distorcem.
- [ ] Portfólio foi removido quando não existem imagens suficientes.

## Desktop

- [ ] Página revisada em 1440 px.
- [ ] Página revisada em 1920 px.
- [ ] Conteúdo não fica largo demais.
- [ ] Header, hero, grids e rodapé mantêm alinhamento.
- [ ] Hovers não deslocam o layout.
- [ ] Não existe scroll horizontal.

## Tablet

- [ ] Página revisada em 768 px.
- [ ] Página revisada em 1024 px.
- [ ] Grids quebram em colunas adequadas.
- [ ] Menu e CTAs permanecem utilizáveis.
- [ ] Imagens preservam proporção e recorte.
- [ ] Não existe scroll horizontal.

## Mobile

- [ ] Página revisada em 320 px.
- [ ] Página revisada em 375 px.
- [ ] Página revisada em 430 px.
- [ ] Menu abre, fecha, responde ao Escape e atualiza `aria-expanded`.
- [ ] Títulos não cortam nem ultrapassam a tela.
- [ ] Botões possuem área de toque confortável.
- [ ] FAQ funciona por toque e teclado.
- [ ] Botão flutuante não cobre o CTA móvel.
- [ ] A barra móvel respeita safe area.
- [ ] Não existe scroll horizontal.

## Velocidade

- [ ] `npm run build` termina sem erro.
- [ ] Não existem bibliotecas visuais desnecessárias.
- [ ] JavaScript está limitado a menu, revelação e carrossel.
- [ ] Fontes locais usam WOFF2 e `font-display: swap`.
- [ ] Imagens pesadas foram redimensionadas e comprimidas.
- [ ] A primeira dobra não depende de imagem carregada com lazy loading.
- [ ] Não há layout shift visível.

## Acessibilidade

- [ ] Navegação completa funciona por teclado.
- [ ] Foco é claramente visível.
- [ ] Contraste foi testado.
- [ ] Menu possui nome acessível.
- [ ] Botões possuem texto específico.
- [ ] FAQ usa `details` e `summary` sem remover comportamento nativo.
- [ ] Imagens possuem alternativas adequadas.
- [ ] A ordem visual acompanha a ordem do DOM.
- [ ] `prefers-reduced-motion` desativa movimento não essencial.
- [ ] O zoom de 200% mantém conteúdo utilizável.

## Limpeza final

- [ ] `rg` não encontra nome, cidade, WhatsApp, serviços ou links da empresa anterior.
- [ ] Não existe lorem ipsum.
- [ ] Não existem placeholders públicos.
- [ ] As páginas demonstrativas não utilizadas foram removidas da versão final.
- [ ] `npm test` passou.
