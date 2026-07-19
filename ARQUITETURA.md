# Arquitetura da Base Mestre

## Princípio

Os componentes não conhecem a empresa. Eles recebem um `PageConfig` composto por cinco camadas:

1. `company`: fatos da empresa e links.
2. `whatsapp`: número, mensagens e ações.
3. `identity`: tokens visuais.
4. `sections`: ordem, presença e variações.
5. `content`: copy e itens.

`src/data/sites.ts` combina essas camadas. `PageRenderer.astro` percorre a ordem configurada, ignora seções desativadas e entrega a variação escolhida ao componente.

## Jornada de copy convertida em componentes

| Função comercial | Componente | Responsabilidade |
| --- | --- | --- |
| Captar atenção e esclarecer | `hero/Hero.astro` | Proposta, público, CTA e microprovas |
| Gerar identificação | `problem/Problem.astro` | Contexto sem medo exagerado |
| Apresentar o caminho | `solution/Solution.astro` | Mecanismo e benefícios práticos |
| Dar compreensão | `services/Services.astro` | Serviço com uso e benefício |
| Reduzir insegurança | `process/Process.astro` | Próximas etapas previsíveis |
| Aumentar valor percebido | `differentials/Differentials.astro` | Diferenças explicadas concretamente |
| Sustentar confiança | `trust/Trust.astro` | Provas reais ou substituto responsável |
| Criar identificação | `audience/Audience.astro` | Perfis e situações atendidas |
| Mostrar evidência visual | `portfolio/Portfolio.astro` | Imagens reais quando disponíveis |
| Reforçar presença local | `location/Location.astro` | Área, formato e confirmação |
| Reduzir objeções | `faq/Faq.astro` | Dúvidas que impedem a ação |
| Encerrar a decisão | `cta/FinalCta.astro` | Ação específica e microtexto de segurança |

## Fundação compartilhada

- HTML semântico gerado estaticamente pelo Astro.
- Um único contrato TypeScript em `src/types/site.ts`.
- Tokens convertidos em custom properties pelo helper `src/lib/tokens.ts`.
- CSS mobile-first compartilhado e diferenças por `.system-local`, `.system-premium` e `.system-authority`.
- WhatsApp gerado por `src/lib/whatsapp.ts`.
- SEO e schema no layout único.
- JavaScript único e progressivo para menu, animação e carrossel.

## Por que os três sistemas não são três projetos

As rotas usam o mesmo layout, renderer, componentes, scripts, tipos, acessibilidade e mecanismo de SEO. O que muda é a combinação de dados, tokens, ordem, variação e classes de sistema. Isso preserva manutenção central e permite resultados com ritmos diferentes.
