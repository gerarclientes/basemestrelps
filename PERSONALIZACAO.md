# Personalização com inteligência artificial

Este processo foi pensado para gerar páginas próprias sem transformar a base em uma simples troca de textos e cores.

## 1. Reunir o mínimo viável

Forneça à IA, quando existir:

- nome, segmento, cidade e público;
- serviço ou objetivo comercial principal;
- CTA principal;
- WhatsApp, Instagram e Google Maps;
- logo;
- paleta e fontes existentes;
- imagem de referência visual;
- fotos reais disponíveis;
- serviços;
- diferenciais comprováveis;
- avaliações, números ou credenciais reais;
- regiões atendidas;
- informações que não podem ser afirmadas.

Se um dado não existir, marque como ausente. Não peça para a IA “completar” avaliações, números, certificações ou resultados.

## 2. Escolher o sistema inicial

- `local`: serviços técnicos, residenciais, automotivos, construção, manutenção, internet e limpeza.
- `premium`: estética, barbearia, marmoraria, móveis, arquitetura, decoração, eventos e serviços visuais.
- `authority`: advocacia, clínica, contabilidade, consultoria, seguros e B2B especializado.

O sistema é um ponto de partida. A IA pode combinar, por exemplo, a hierarquia do sistema de autoridade com uma galeria do premium.

## 3. Analisar a referência visual

Peça para a IA registrar antes de editar:

1. contraste predominante;
2. papel da cor principal e da cor de destaque;
3. personalidade das fontes;
4. densidade e largura dos conteúdos;
5. ritmo vertical;
6. cantos, bordas e sombras;
7. formato e direção das imagens;
8. composição do hero;
9. tratamento dos cards;
10. nível de movimento.

Depois, peça para traduzir essas observações em `src/config/identity.ts`, `src/config/sections.ts` e, somente quando necessário, nas classes do sistema em `src/styles/components.css`.

## 4. Posicionar a marca antes de escrever

A IA deve responder:

- O que a empresa faz?
- Para quem?
- Qual situação leva o visitante a procurar ajuda?
- Qual benefício prático a empresa entrega?
- Que mecanismo ou processo torna a proposta compreensível?
- Que provas reais existem?
- Que objeções impedem o contato?
- Qual ação deve encerrar a página?

Com isso, escreva a copy em `src/data/content.ts`. Frases genéricas devem ser concretizadas.

Ruim: “atendimento personalizado”.

Melhor: “antes de indicar uma solução, a equipe entende sua necessidade, prazo e contexto para orientar o caminho mais adequado”.

## 5. Montar a jornada

Defina em `src/config/sections.ts`:

- seções necessárias;
- ordem comercial;
- variação de cada seção;
- portfólio ativo ou inativo;
- substituto para provas ausentes.

Preserve a lógica, não uma ordem rígida:

```text
clareza inicial → identificação → solução → compreensão → confiança → objeções → ação
```

Para um serviço urgente, serviços e área atendida podem aparecer cedo. Para um projeto premium, portfólio pode anteceder o problema. Para consultoria, confiança e processo podem vir antes dos detalhes de serviço.

## 6. Aplicar identidade sem “pintar componente por componente”

Altere primeiro os tokens de `src/config/identity.ts`. Use:

- `primary` para ações;
- `secondary` para áreas de contraste;
- `accent` com moderação;
- `background` como base;
- `surface` e `surfaceAlt` para agrupamento;
- `text` e `textMuted` para hierarquia;
- `border` para separação discreta.

Depois ajuste fontes, raios e ritmo. Evite inserir novos hexadecimais dentro dos componentes.

## 7. Trabalhar as imagens

Prioridade recomendada:

1. hero;
2. uma imagem institucional ou de contexto;
3. portfólio somente com material suficiente;
4. ícones, tipografia, números e blocos gráficos para completar a página.

Converta imagens para WebP ou AVIF, use nomes descritivos e configure `alt`, `ratio` e `position`. Não use texto essencial dentro das imagens.

## 8. Configurar conversão

- Defina um CTA principal específico.
- Configure o número e as mensagens em `src/config/whatsapp.ts`.
- Use mensagens contextuais quando a seção pedir outro enquadramento.
- Mantenha CTA no header, hero, meio da página e final.
- Confirme que o botão flutuante e a barra móvel não cobrem conteúdo.

## 9. Configurar SEO

- Atualize URL, title, description, cidade, serviço e OG.
- Escolha `LocalBusiness` ou `ProfessionalService`.
- Use os termos naturalmente na copy.
- Mantenha `isDemo: true` durante produção e aprovação.
- Só mude para `false` quando domínio, conteúdo e links estiverem validados.

## 10. Validar e limpar

Antes da entrega, a IA deve procurar por:

```bash
rg -n "Demonstração|Exemplo|a confirmar|Sua cidade|WhatsApp a configurar|lorem|placeholder" src public
```

Depois deve executar:

```bash
npm test
```

Finalize com `CHECKLIST.md` e uma inspeção visual real em mobile e desktop.

## Prompt recomendado para outra IA

```text
Adapte esta Base Mestre para a empresa descrita no briefing.

Antes de editar, analise a referência visual e registre paleta, contraste, tipografia, densidade, espaçamento, cards, botões, imagens e ritmo. Escolha o sistema inicial mais adequado, mas não preserve sua estética se a referência exigir outra direção.

Centralize dados em src/config/company.ts, identidade em src/config/identity.ts, WhatsApp em src/config/whatsapp.ts, copy em src/data/content.ts e ordem/variações em src/config/sections.ts. Não espalhe conteúdo pelos componentes.

Não invente avaliações, números, certificações, clientes ou resultados. Quando não houver provas, use compromissos verificáveis, processo, portfólio real, FAQ e informações para decidir.

Use CTA específico, mensagens contextuais, imagens locais otimizadas, alt descritivo e object-position. Preserve acessibilidade, responsividade, redução de movimento, SEO e modo demonstração.

No final, execute npm test, revise 320 px, 375 px, tablet e desktop, procure conteúdo residual e entregue um resumo das decisões.
```
