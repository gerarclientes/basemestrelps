import type { PageContent } from "@/types/site";

export const contentByModel: Record<string, PageContent> = {
  local: {
    hero: {
      eyebrow: "Serviços técnicos em Curitiba",
      title: "Instalação e manutenção com orientação clara desde o primeiro contato.",
      description: "Uma demonstração de página para empresas técnicas que precisam explicar o serviço, reduzir dúvidas e transformar visitas em solicitações de atendimento.",
      primaryCta: "Solicitar atendimento pelo WhatsApp",
      secondaryCta: "Ver serviços",
      secondaryHref: "#servicos",
      proofPoints: ["Atendimento local", "Orçamento orientado", "Processo explicado"],
      media: {
        alt: "Composição gráfica técnica que representa diagnóstico, planejamento e execução",
        ratio: "landscape",
        label: "Diagnóstico • orientação • execução"
      }
    },
    problem: {
      eyebrow: "O problema",
      title: "Quando falta orientação, um serviço simples pode virar atraso e retrabalho.",
      description: "Muitos clientes chegam depois de receber informações vagas, propostas sem contexto ou soluções que não consideram o ambiente. A página mostra que a empresa entende essa realidade sem dramatizar.",
      support: "Resolver bem começa por entender a necessidade antes de indicar o serviço.",
      items: [
        { title: "Diagnóstico incompleto", description: "Sem entender o cenário, o orçamento pode não refletir o que realmente precisa ser feito." },
        { title: "Etapas pouco claras", description: "O cliente não sabe o que enviar, quanto tempo leva ou o que acontece depois do contato." },
        { title: "Solução por tentativa", description: "A falta de orientação aumenta o risco de retrabalho, custo inesperado e perda de tempo." }
      ]
    },
    solution: {
      eyebrow: "Uma forma mais clara de resolver",
      title: "Do diagnóstico à finalização, cada etapa tem um próximo passo definido.",
      description: "A empresa entende o contexto, orienta as informações necessárias e apresenta um caminho adequado antes de executar. Isso facilita a decisão e torna o atendimento mais previsível.",
      items: [
        { title: "Entendimento inicial", description: "A necessidade, o ambiente e a urgência são considerados antes da indicação." },
        { title: "Orientação objetiva", description: "O cliente sabe quais informações enviar e como o atendimento será conduzido." },
        { title: "Execução combinada", description: "Prazo, escopo e próximos passos ficam claros antes da realização do serviço." }
      ],
      ctaLabel: "Explicar minha necessidade"
    },
    services: {
      eyebrow: "Serviços",
      title: "Soluções técnicas apresentadas pelo benefício que entregam.",
      description: "A quantidade de cards se adapta automaticamente. Cada serviço explica o que é, quando faz sentido e como ajuda o cliente.",
      items: [
        { title: "Instalação técnica", description: "Avaliação do ambiente, posicionamento adequado e instalação planejada para favorecer funcionamento e durabilidade.", icon: "spark" },
        { title: "Manutenção preventiva", description: "Revisão periódica para reduzir falhas, preservar o desempenho e antecipar necessidades de correção.", icon: "clock" },
        { title: "Assistência e reparo", description: "Análise do problema e orientação sobre o caminho mais adequado antes da execução do reparo.", icon: "shield" },
        { title: "Atendimento empresarial", description: "Organização de demandas recorrentes para comércios, condomínios e empresas que precisam de previsibilidade.", icon: "check" }
      ],
      ctaLabel: "Solicitar orçamento orientado"
    },
    process: {
      eyebrow: "Como funciona",
      title: "Um processo simples do primeiro contato à finalização.",
      description: "A jornada responde antecipadamente o que acontece depois que o cliente chama no WhatsApp.",
      items: [
        { title: "Primeiro contato", description: "Você informa o que precisa e compartilha os detalhes iniciais." },
        { title: "Entendimento", description: "A equipe tira dúvidas e identifica o melhor caminho para a demanda." },
        { title: "Avaliação", description: "Quando necessário, são solicitadas fotos, medidas ou uma visita técnica." },
        { title: "Execução", description: "Com o escopo aprovado, o serviço é agendado e realizado conforme combinado." }
      ],
      ctaLabel: "Iniciar atendimento"
    },
    differentials: {
      eyebrow: "Por que escolher",
      title: "Diferenciais explicados de forma concreta.",
      description: "Em vez de prometer “qualidade e excelência”, a página mostra como o jeito de trabalhar reduz insegurança para o cliente.",
      items: [
        { title: "Contato com contexto", description: "A equipe entende a necessidade antes de enviar informações genéricas ou um orçamento sem base.", icon: "check" },
        { title: "Etapas visíveis", description: "O cliente sabe o que enviar, como o serviço avança e qual será o próximo passo.", icon: "arrow" },
        { title: "Decisão orientada", description: "A indicação considera ambiente, uso e prioridade, não apenas a venda imediata.", icon: "shield" }
      ]
    },
    trust: {
      eyebrow: "Confiança sem invenção",
      title: "Quando não há avaliações ou números, a segurança vem da clareza.",
      description: "Esta demonstração não cria depoimentos, certificações ou resultados. Ela substitui provas ausentes por compromissos verificáveis de atendimento.",
      items: [
        { title: "Escopo explicado", description: "O cliente entende o que está incluído antes de aprovar." },
        { title: "Informações confirmadas", description: "Prazos, disponibilidade e condições são validados no atendimento." },
        { title: "Dúvidas antes da decisão", description: "O primeiro contato serve para orientar, não para pressionar." }
      ]
    },
    audience: {
      eyebrow: "Para quem é",
      title: "Para quem precisa resolver um serviço técnico sem depender de tentativa e erro.",
      items: [
        { title: "Residências", description: "Para necessidades pontuais de instalação, revisão ou correção." },
        { title: "Comércios", description: "Para ambientes que dependem de funcionamento contínuo e atendimento organizado." },
        { title: "Empresas e condomínios", description: "Para demandas recorrentes, planejamento e acompanhamento." }
      ]
    },
    portfolio: { title: "Projetos", items: [] },
    location: {
      eyebrow: "Área de atendimento",
      title: "Atendimento em Curitiba e cidades próximas.",
      description: "A localização reforça presença regional e ajuda o visitante a confirmar rapidamente se a empresa atende seu endereço.",
      support: "Disponibilidade e deslocamento devem ser confirmados pelo WhatsApp.",
      ctaLabel: "Confirmar atendimento na minha região"
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Respostas que reduzem objeções antes do contato.",
      description: "Perguntas úteis substituem blocos genéricos e ajudam o visitante a avançar com segurança.",
      faqs: [
        { question: "Como solicito um orçamento?", answer: "Chame pelo WhatsApp, informe o serviço e envie os detalhes iniciais. A equipe orienta quais informações ainda são necessárias." },
        { question: "Preciso enviar fotos ou medidas?", answer: "Em muitas demandas, fotos, medidas e informações do local ajudam a entender a necessidade e agilizam a avaliação." },
        { question: "Vocês atendem minha região?", answer: "A área principal aparece nesta página. Para confirmar disponibilidade no seu endereço, fale com a equipe pelo WhatsApp." },
        { question: "Posso tirar dúvidas antes de contratar?", answer: "Sim. O primeiro contato existe justamente para entender o cenário e orientar o melhor caminho antes da decisão." }
      ]
    },
    cta: {
      eyebrow: "Próximo passo",
      title: "Explique o que precisa e receba uma orientação inicial.",
      description: "Fale com a equipe pelo WhatsApp para entender o melhor caminho, as informações necessárias e os próximos passos.",
      support: "Você tira dúvidas antes de decidir.",
      ctaLabel: "Solicitar atendimento pelo WhatsApp"
    },
    footerDescription: "Estrutura demonstrativa para empresas técnicas locais. Todo o conteúdo deve ser validado e substituído antes da publicação.",
    microcopy: {
      ctaSupport: "Contato direto e orientado.",
      responseTime: "Prazo de retorno a confirmar.",
      privacy: "A mensagem será aberta no WhatsApp após a configuração do número."
    }
  },
  premium: {
    hero: {
      eyebrow: "Projetos que começam pela escuta",
      title: "Matéria, proporção e acabamento para espaços com presença própria.",
      description: "Uma composição editorial para marcas em que imagem, detalhe e percepção de valor fazem parte da decisão.",
      primaryCta: "Enviar meu projeto pelo WhatsApp",
      secondaryCta: "Explorar trabalhos",
      secondaryHref: "#portfolio",
      proofPoints: ["Projeto sob medida", "Curadoria de materiais", "Acompanhamento por etapas"],
      media: {
        alt: "Composição abstrata editorial inspirada em materiais, volumes e acabamento",
        ratio: "portrait",
        label: "Forma • matéria • detalhe"
      }
    },
    problem: {
      eyebrow: "Antes da execução",
      title: "Um projeto visualmente bonito ainda precisa funcionar no espaço, no prazo e no uso real.",
      description: "Escolhas feitas apenas por aparência podem gerar proporções inadequadas, materiais incompatíveis e detalhes que não conversam entre si. A curadoria organiza essas decisões antes da execução.",
      support: "O resultado começa na qualidade das escolhas que antecedem a obra."
    },
    solution: {
      eyebrow: "A proposta",
      title: "Uma leitura cuidadosa do ambiente para transformar intenção em direção visual.",
      description: "O processo conecta referências, uso, materiais e acabamento em uma solução coerente. Cada decisão passa a ter função, não apenas aparência.",
      items: [
        { title: "Leitura do contexto", description: "Entendimento do espaço, das referências e da experiência desejada." },
        { title: "Curadoria", description: "Seleção de materiais, proporções e soluções que trabalham em conjunto." },
        { title: "Acompanhamento", description: "Organização das etapas para preservar a intenção do projeto na execução." }
      ],
      ctaLabel: "Conversar sobre meu projeto"
    },
    services: {
      eyebrow: "O que fazemos",
      title: "Serviços apresentados como partes de uma experiência maior.",
      description: "A lista editorial evita a sensação de catálogo e cria espaço para explicar valor, aplicação e contexto.",
      items: [
        { title: "Projeto e conceito", description: "Definição da direção estética e funcional que orienta escolhas posteriores.", meta: "01" },
        { title: "Curadoria de materiais", description: "Combinações pensadas para uso, manutenção, iluminação e percepção do espaço.", meta: "02" },
        { title: "Detalhamento", description: "Proporções e encontros definidos para reduzir improvisos durante a execução.", meta: "03" },
        { title: "Acompanhamento", description: "Suporte nas etapas decisivas para manter coerência entre conceito e resultado.", meta: "04" }
      ],
      ctaLabel: "Enviar referências do projeto"
    },
    process: {
      eyebrow: "O processo",
      title: "Tempo para entender. Critério para escolher. Clareza para executar.",
      items: [
        { title: "Imersão", description: "Referências, prioridades, medidas e contexto do projeto são organizados." },
        { title: "Direção", description: "A proposta central define a linguagem, o ritmo e os materiais." },
        { title: "Desenvolvimento", description: "Escolhas e detalhes são refinados conforme as necessidades reais." },
        { title: "Entrega", description: "As decisões são apresentadas de forma clara para orientar a execução." }
      ]
    },
    differentials: {
      eyebrow: "Nosso olhar",
      title: "Menos escolhas aleatórias. Mais coerência entre cada detalhe.",
      items: [
        { title: "Estética com função", description: "A aparência é construída a partir do uso e da experiência desejada." },
        { title: "Composição autoral", description: "Referências orientam o projeto sem transformar o resultado em cópia." },
        { title: "Apresentação clara", description: "Decisões visuais são explicadas para que o cliente entenda o caminho." }
      ]
    },
    trust: {
      eyebrow: "Para decidir com segurança",
      title: "O processo ocupa o lugar de promessas que a marca ainda não pode comprovar.",
      description: "Sem avaliações reais ou números fornecidos, esta composição reforça critérios de decisão e mostra como o atendimento protege a coerência do projeto.",
      items: [
        { title: "Referências organizadas", description: "O que inspira o projeto é traduzido em princípios aplicáveis." },
        { title: "Escolhas justificadas", description: "Materiais e soluções são apresentados com contexto de uso." },
        { title: "Validação por etapas", description: "O cliente acompanha decisões importantes antes da execução." }
      ]
    },
    audience: {
      eyebrow: "Para quem criamos",
      title: "Para projetos que pedem identidade, critério e atenção ao detalhe.",
      items: [
        { title: "Residências", description: "Ambientes pensados para rotina, permanência e expressão pessoal." },
        { title: "Espaços comerciais", description: "Projetos que precisam transformar posicionamento em experiência." },
        { title: "Reformas pontuais", description: "Intervenções menores que ainda exigem coerência visual e funcional." }
      ]
    },
    portfolio: {
      eyebrow: "Portfólio adaptável",
      title: "Uma galeria que muda de ritmo conforme a quantidade de imagens.",
      description: "Os blocos abaixo usam composições abstratas intencionais. Na personalização, substitua-os por imagens reais com proporções e posições controladas.",
      items: [
        { title: "Projeto essencial", description: "Volume, luz e superfície", meta: "Destaque" },
        { title: "Composição natural", description: "Textura e contraste", meta: "Detalhe" },
        { title: "Espaço de convivência", description: "Proporção e fluxo", meta: "Projeto" },
        { title: "Acabamento preciso", description: "Encontros e continuidade", meta: "Detalhe" },
        { title: "Identidade aplicada", description: "Forma e atmosfera", meta: "Comercial" }
      ]
    },
    location: {
      eyebrow: "Atendimento",
      title: "Projetos em Campinas e região, com análise inicial pelo WhatsApp.",
      description: "O primeiro contato organiza referências, localização e momento do projeto para confirmar disponibilidade e formato de atendimento.",
      support: "Atendimento em outras cidades sob consulta.",
      ctaLabel: "Verificar disponibilidade"
    },
    faq: {
      eyebrow: "Perguntas antes de começar",
      title: "Clareza também faz parte da experiência.",
      faqs: [
        { question: "O que preciso enviar no primeiro contato?", answer: "Você pode começar com uma breve descrição, localização, referências e imagens do espaço. A equipe orienta o que ainda será necessário." },
        { question: "É possível trabalhar com poucas referências?", answer: "Sim. O processo ajuda a transformar ideias ainda soltas em critérios mais claros para o projeto." },
        { question: "Vocês atendem outras cidades?", answer: "O atendimento principal está indicado na página. Projetos em outras cidades dependem do escopo e devem ser consultados." },
        { question: "Quando recebo uma proposta?", answer: "Após entender o momento, o escopo e as necessidades do projeto, a equipe informa o formato de trabalho e os próximos passos." }
      ]
    },
    cta: {
      eyebrow: "Comece pelas referências",
      title: "Envie seu projeto e descubra qual direção faz sentido para ele.",
      description: "Compartilhe o que já existe — imagens, medidas, ideias ou apenas o contexto — para receber uma orientação inicial.",
      support: "A primeira conversa organiza o caminho antes de qualquer decisão.",
      ctaLabel: "Enviar meu projeto pelo WhatsApp"
    },
    footerDescription: "Composição editorial demonstrativa para negócios de forte apelo visual. Substitua todo o conteúdo fictício antes de publicar.",
    microcopy: {
      ctaSupport: "Comece com o que você já tem.",
      responseTime: "Disponibilidade confirmada no atendimento.",
      privacy: "Suas referências serão usadas apenas para entender o projeto."
    }
  },
  authority: {
    hero: {
      eyebrow: "Orientação especializada para decisões importantes",
      title: "Clareza técnica para avaliar cenários, riscos e próximos passos.",
      description: "Uma página institucional contemporânea para serviços em que confiança nasce da precisão, do processo e da forma como a informação é apresentada.",
      primaryCta: "Agendar uma conversa inicial",
      secondaryCta: "Conhecer áreas de atuação",
      secondaryHref: "#servicos",
      proofPoints: ["Análise com contexto", "Processo confidencial", "Comunicação objetiva"],
      media: {
        alt: "Composição institucional abstrata que representa análise, critério e confiança",
        ratio: "portrait",
        label: "Análise • contexto • direção"
      }
    },
    problem: {
      eyebrow: "O contexto",
      title: "Decisões especializadas ficam mais difíceis quando informação e consequência não estão organizadas.",
      description: "Em situações técnicas, jurídicas, clínicas ou empresariais, o visitante não precisa de promessas. Ele precisa compreender o cenário, os riscos e o que pode ser feito a partir dali.",
      support: "Segurança começa quando o próximo passo deixa de ser uma suposição."
    },
    solution: {
      eyebrow: "A proposta de valor",
      title: "Uma análise estruturada para transformar complexidade em direção prática.",
      description: "O atendimento reúne contexto, documentos e prioridades para orientar caminhos possíveis com uma linguagem acessível e sem conclusões precipitadas.",
      items: [
        { title: "Compreensão do cenário", description: "O contexto é analisado antes de indicar qualquer direção." },
        { title: "Critérios claros", description: "Riscos, alternativas e limites são explicados de forma objetiva." },
        { title: "Próximos passos", description: "A pessoa entende o que precisa reunir, decidir ou acompanhar." }
      ]
    },
    services: {
      eyebrow: "Áreas de atuação",
      title: "Serviços organizados pelo tipo de decisão que ajudam a conduzir.",
      description: "A nomenclatura pode ser adaptada para advocacia, saúde, contabilidade, seguros, consultorias ou serviços B2B.",
      items: [
        { title: "Análise inicial", description: "Leitura do contexto para identificar as informações relevantes e os caminhos possíveis.", meta: "01" },
        { title: "Orientação especializada", description: "Explicação clara de critérios, riscos, limites e alternativas para a decisão.", meta: "02" },
        { title: "Planejamento de ação", description: "Organização de etapas, documentos, responsáveis e prioridades para avançar.", meta: "03" },
        { title: "Acompanhamento", description: "Suporte nas fases em que novas informações exigem revisão e alinhamento.", meta: "04" }
      ],
      ctaLabel: "Falar sobre meu caso"
    },
    process: {
      eyebrow: "Como funciona",
      title: "Um processo previsível para situações que já são complexas.",
      items: [
        { title: "Contato inicial", description: "Você apresenta a situação e recebe orientação sobre as informações necessárias." },
        { title: "Análise do contexto", description: "O cenário é organizado considerando objetivos, limites e documentos disponíveis." },
        { title: "Direcionamento", description: "Caminhos possíveis e próximos passos são explicados de forma clara." },
        { title: "Acompanhamento", description: "Quando contratado, o trabalho segue com atualizações e marcos definidos." }
      ]
    },
    differentials: {
      eyebrow: "Critérios de confiança",
      title: "O que a pessoa pode esperar do atendimento — e por que isso importa.",
      description: "A comparação não ataca concorrentes. Ela contrasta uma experiência confusa com uma experiência bem orientada.",
      items: [
        { title: "Com contexto", description: "A orientação considera a situação real antes de apresentar alternativas.", meta: "Em vez de respostas genéricas" },
        { title: "Com limites claros", description: "Possibilidades e restrições são apresentadas sem prometer resultados.", meta: "Em vez de promessas vagas" },
        { title: "Com continuidade", description: "O cliente sabe quais são as etapas e quando haverá novas decisões.", meta: "Em vez de silêncio entre fases" }
      ]
    },
    trust: {
      eyebrow: "Confiança responsável",
      title: "Sem credenciais inventadas. Sem números de efeito. Sem promessas absolutas.",
      description: "Quando o briefing não fornece avaliações, certificações ou resultados, a base usa compromissos de atendimento que podem ser confirmados na prática.",
      items: [
        { title: "Confidencialidade", description: "Informações sensíveis são tratadas com o cuidado adequado ao serviço." },
        { title: "Transparência", description: "Escopo, limites e próximos passos são apresentados antes da contratação." },
        { title: "Comunicação", description: "A pessoa entende o andamento e sabe quando novas decisões serão necessárias." }
      ]
    },
    audience: {
      eyebrow: "Para quem é",
      title: "Para quem precisa entender melhor antes de decidir.",
      items: [
        { title: "Pessoas diante de uma decisão técnica", description: "Quando existe informação, mas falta contexto para avaliar o próximo passo." },
        { title: "Empresas que precisam reduzir risco", description: "Quando a decisão afeta operação, contrato, equipe ou continuidade." },
        { title: "Equipes que precisam organizar responsabilidades", description: "Quando várias partes participam e as etapas precisam ficar claras." }
      ]
    },
    portfolio: { title: "Projetos", items: [] },
    location: {
      eyebrow: "Atendimento",
      title: "Atendimento em São Paulo e possibilidade de reuniões remotas.",
      description: "O formato depende da natureza do serviço, das informações envolvidas e da necessidade de encontros presenciais.",
      support: "Confirme disponibilidade e formato no primeiro contato.",
      ctaLabel: "Confirmar formato de atendimento"
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Informações para chegar ao primeiro contato com mais segurança.",
      faqs: [
        { question: "O que acontece na conversa inicial?", answer: "A conversa serve para entender o contexto, identificar as informações necessárias e explicar quais próximos passos podem fazer sentido." },
        { question: "Preciso reunir documentos antes de falar com a equipe?", answer: "Você pode iniciar com o que já possui. Depois de entender a situação, a equipe informa quais documentos ou dados serão relevantes." },
        { question: "Existe garantia de resultado?", answer: "Não. Serviços especializados dependem de contexto, variáveis e decisões de terceiros. A página deve explicar o trabalho sem prometer resultados absolutos." },
        { question: "O atendimento pode ser remoto?", answer: "Em muitos casos, sim. O formato adequado deve ser confirmado conforme a natureza do serviço e a necessidade de análise presencial." }
      ]
    },
    cta: {
      eyebrow: "Conversa inicial",
      title: "Organize o cenário antes de tomar a próxima decisão.",
      description: "Apresente sua situação, tire dúvidas iniciais e entenda quais informações serão necessárias para avaliar o caminho com responsabilidade.",
      support: "Contato confidencial, objetivo e sem promessa de resultado.",
      ctaLabel: "Agendar uma conversa inicial"
    },
    footerDescription: "Composição demonstrativa para serviços especializados. Nenhuma credencial, resultado ou avaliação foi inventada.",
    microcopy: {
      ctaSupport: "Entenda o próximo passo antes de decidir.",
      responseTime: "Disponibilidade informada após o contato.",
      privacy: "Evite enviar dados sensíveis antes de receber orientação."
    }
  }
};
