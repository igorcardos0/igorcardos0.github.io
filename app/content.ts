export type Language = "pt" | "en";

export interface Job {
  logo: "lusa" | "v4" | "alplatech" | "games" | "person" | "study";
  current?: boolean;
  start: string;
  end: string;
  company: string;
  role: string;
  description: string;
  details?: string[];
  tags: string[];
}

export interface CaseMedia {
  kind: "video" | "image";
  src: string;
  fallback?: string;
  poster?: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  owner: string;
  category: string;
  description: string;
  result: string;
  tags: string[];
  modalTitle: string;
  modalCategory: string;
  summary: string;
  media?: CaseMedia;
  challenge: string[];
  solution: string;
  stack: [string, string][];
  modules: [string, string][];
  role: string[];
  impact: string[];
  links?: { label: string; href: string }[];
}

export interface Delivery {
  id: string;
  icon: "chart" | "globe" | "check" | "layers";
  title: string;
  context: string;
  description: string;
  filters: string[];
}

export const nav = {
  pt: [
    { id: "inicio", label: "Início", number: "01" },
    { id: "sobre", label: "Sobre", number: "02" },
    { id: "experiencia", label: "Carreira", number: "03" },
    { id: "projetos", label: "Projetos", number: "04" },
    { id: "processo", label: "Processo", number: "05" },
    { id: "contato", label: "Contato", number: "06" },
  ],
  en: [
    { id: "inicio", label: "Home", number: "01" },
    { id: "sobre", label: "About", number: "02" },
    { id: "experiencia", label: "Career", number: "03" },
    { id: "projetos", label: "Projects", number: "04" },
    { id: "processo", label: "Process", number: "05" },
    { id: "contato", label: "Contact", number: "06" },
  ],
};

export type SkillIcon = "server" | "database" | "cloud" | "monitor" | "brain" | "check";

export const skills: Record<Language, { icon: SkillIcon; title: string; items: string }[]> = {
  pt: [
    { icon: "server", title: "Back-end e APIs", items: "Node.js · Python · PHP · Rust · NestJS · Express · Laravel · FastAPI · REST · Webhooks · OpenAPI · BullMQ" },
    { icon: "database", title: "Bancos de dados", items: "PostgreSQL · MySQL · MongoDB · Redis · Supabase · Prisma · Drizzle" },
    { icon: "cloud", title: "Cloud e infraestrutura", items: "AWS · EC2 e EBS · VPC · IAM · S3 · CloudWatch · Lambda · DigitalOcean · Docker · Linux" },
    { icon: "monitor", title: "Front-end e mobile", items: "TypeScript · Next.js · React · React Native (Expo) · Angular · Tailwind CSS · Electron" },
    { icon: "brain", title: "IA e automação", items: "LLMs · Agentes · Claude Agent SDK · LangGraph · LangChain · RAG · Embeddings · n8n" },
    { icon: "check", title: "Testes e entrega", items: "Vitest · Playwright · Git · GitHub Actions · CI/CD · Vercel" },
  ],
  en: [
    { icon: "server", title: "Back-end & APIs", items: "Node.js · Python · PHP · Rust · NestJS · Express · Laravel · FastAPI · REST · Webhooks · OpenAPI · BullMQ" },
    { icon: "database", title: "Databases", items: "PostgreSQL · MySQL · MongoDB · Redis · Supabase · Prisma · Drizzle" },
    { icon: "cloud", title: "Cloud & infrastructure", items: "AWS · EC2 and EBS · VPC · IAM · S3 · CloudWatch · Lambda · DigitalOcean · Docker · Linux" },
    { icon: "monitor", title: "Front-end & mobile", items: "TypeScript · Next.js · React · React Native (Expo) · Angular · Tailwind CSS · Electron" },
    { icon: "brain", title: "AI & automation", items: "LLMs · Agents · Claude Agent SDK · LangGraph · LangChain · RAG · Embeddings · n8n" },
    { icon: "check", title: "Testing & delivery", items: "Vitest · Playwright · Git · GitHub Actions · CI/CD · Vercel" },
  ],
};

export const experience: Record<Language, Job[]> = {
  pt: [
    { logo: "lusa", start: "Jul 2026", end: "Dez 2026", company: "LUSA Brasil", role: "Engenheiro de Software Full Stack Pleno", description: "Sistemas de pagamentos, rastreamento e IA por trás das campanhas de duas ONGs, com R$ 20 milhões em doações por mês. Do desenvolvimento ao deploy e à sustentação em produção.", details: [
        "Ajudei a manter as doações no ar em quedas de meio de pagamento de 3 a 4 horas (cerca de R$ 6 mil a cada 10 minutos), com failover automático entre provedores, fallback de pagamento e monitoramento com alertas (UptimeRobot).",
        "Participei do desenvolvimento da iCharity (front-end e Pix), plataforma de doações com gateway próprio: split na origem (a ONG recebe 100%), Pix e Pix Automático, razão contábil só de acréscimo e conciliação automática com o provedor, em Laravel e PostgreSQL, com cerca de 400 testes.",
        "Escrevi o pacote TypeScript de gateway (failover automático e erros tipados) usado por todos os sistemas, integrando Stripe, PayPal, Woovi e Infopago, com confirmação de vendas por webhook.",
        "Refiz 100% do painel de webhooks que confirma as doações e envia eventos de conversão à Meta (Facebook CAPI) e à Utmify, aprovado pelo CEO e pela equipe.",
        "Construí páginas de campanha em Next.js que contribuíram para um aumento de 16% na receita mensal da SOS Animal Help e migrei 10 sites de ONGs de WordPress para Next.js, mantendo URLs e visual, validados por comparação de screenshots.",
        "Evoluí o app iOS e Android (React Native, Expo), a API em NestJS com MongoDB e o painel em Next.js com checkout próprio; construí o TaskFlow, sistema interno de tarefas (NestJS, Prisma, MySQL, PWA em Next.js, JWT em cookie httpOnly).",
        "Montei CI/CD e deploys automatizados em servidores na AWS (EC2, S3, IAM) e na DigitalOcean, com estimativas de custo, e criei agentes de IA com ferramentas, como um controlador de tráfego que ajusta o orçamento de anúncios por ROI, com limites de segurança e modo só de observação.",
      ], tags: ["Next.js", "NestJS", "React Native", "Laravel", "AWS", "Pix"] },
    { logo: "v4", start: "Set 2025", end: "Jun 2026", company: "V4 Company", role: "Engenheiro de Software Full Stack Pleno", description: "Plataforma interna de dados e automação para operação, financeiro, comercial e mídia, no lugar de dados que ficavam em planilhas, e aplicações com integrações e rastreamento de conversão.", details: [
        "Como um dos dois desenvolvedores, ao lado de um gestor de tráfego pago, escolhi a stack e construí o Atlas, usado por cerca de 15 pessoas, que monitora 30 contas de anúncio e consolida Meta Ads, Google Ads, GA4 e Clarity. O back-end evoluiu de Laravel para serviços em Node.js, NestJS e Python.",
        "Cuidei da infraestrutura, do deploy e do CI/CD: subimos em VPS com Docker e migrei tudo para a AWS: servidores em EC2 com disco em EBS, rede com VPC, Security Groups e Elastic IP, permissões no IAM, DNS e HTTPS, arquivos no S3 e métricas e logs no CloudWatch.",
        "Integrei as APIs do Google Ads, Meta Ads e WhatsApp e automatizei sincronizações manuais; criei o alerta de saldo das contas de anúncio por WhatsApp e automações em n8n em que um LLM interpreta mensagens em texto livre.",
        "Construí páginas e aplicações em React, Next.js, TypeScript e Tailwind, com foco em performance e SEO técnico, com formulários e eventos de conversão (GA4 e GTM) integrados aos sistemas de vendas; criei um bot de WhatsApp e integrações com APIs externas.",
      ], tags: ["Next.js", "NestJS", "Python", "n8n", "Meta Ads", "AWS"] },
    { logo: "alplatech", start: "Nov 2024", end: "Set 2025", company: "ALPLATECH (startup universitária)", role: "Engenheiro de Software Full Stack", description: "Sistemas web e e-commerce sob medida para empresas, do levantamento ao deploy, com Next.js, React, TypeScript, Node.js, Express e PostgreSQL; digitalizei processos feitos em papel e planilha e integrei Shopify e WordPress quando o cliente precisava.", tags: ["React", "Node.js", "PostgreSQL", "APIs", "WordPress"] },
    { logo: "games", start: "Jan 2024", end: "Ago 2024", company: "Studio Games Franchising", role: "Técnico de TI e Automação", description: "Scripts em Python que atualizam jogos e aplicativos automaticamente quando as máquinas ligam à noite; correção de falhas no sistema de acesso; administração da rede local e do parque de máquinas.", tags: ["Python", "Redes", "Automação"] },
    { logo: "person", start: "Dez 2022", end: "Jan 2024", company: "Autônomo", role: "Desenvolvedor Web Freelance", description: "Sites e lojas virtuais para pequenos negócios, em WordPress, PHP, React e Node.js, do levantamento com o cliente à publicação e manutenção.", tags: ["WordPress", "PHP", "React", "Node.js"] },
  ],
  en: [
    { logo: "lusa", start: "Jul 2026", end: "Dec 2026", company: "LUSA Brasil", role: "Mid-Level Full Stack Software Engineer", description: "Payment, tracking and AI systems behind the campaigns of two NGOs, with R$ 20 million in monthly donations. From development to deploy and production support.", details: [
        "Helped keep donations running through payment outages of 3 to 4 hours (about R$ 6k every 10 minutes), with automatic failover between providers, payment fallback and monitoring with alerts (UptimeRobot).",
        "Worked on iCharity (front end and Pix), a donation platform with its own gateway: split at the source (the NGO receives 100%), Pix and Pix Automático, an append-only ledger and automatic reconciliation with the provider, in Laravel and PostgreSQL, with about 400 tests.",
        "Wrote the TypeScript gateway package (automatic failover and typed errors) used by all systems, integrating Stripe, PayPal, Woovi and Infopago, with sales confirmed by webhook.",
        "Rebuilt 100% of the webhook dashboard that confirms donations and sends conversion events to Meta (Facebook CAPI) and Utmify, approved by the CEO and the team.",
        "Built Next.js campaign pages that contributed to a 16% increase in SOS Animal Help's monthly revenue and migrated 10 NGO websites from WordPress to Next.js, keeping URLs and look, validated by screenshot comparison.",
        "Evolved the iOS and Android app (React Native, Expo), the NestJS API with MongoDB and the Next.js dashboard with its own checkout; built TaskFlow, an internal task system (NestJS, Prisma, MySQL, Next.js PWA, JWT in an httpOnly cookie).",
        "Set up CI/CD and automated deploys on AWS servers (EC2, S3, IAM) and DigitalOcean, with cost estimates, and created AI agents with tools, such as a traffic controller that adjusts ad budget by ROI, with safety limits and an observe-only mode.",
      ], tags: ["Next.js", "NestJS", "React Native", "Laravel", "AWS", "Pix"] },
    { logo: "v4", start: "Sep 2025", end: "Jun 2026", company: "V4 Company", role: "Mid-Level Full Stack Software Engineer", description: "Internal data and automation platform for operations, finance, sales and media, replacing data that lived in spreadsheets, plus applications with integrations and conversion tracking.", details: [
        "As one of the two developers, alongside a paid traffic manager, I chose the stack and built Atlas, used by about 15 people, which monitors 30 ad accounts and consolidates Meta Ads, Google Ads, GA4 and Clarity. The back end evolved from Laravel to Node.js, NestJS and Python services.",
        "Handled infrastructure, deploy and CI/CD: we started on a VPS with Docker and I migrated everything to AWS: EC2 servers with EBS disks, a VPC network with Security Groups and Elastic IP, permissions in IAM, DNS and HTTPS, files in S3 and metrics and logs in CloudWatch.",
        "Integrated the Google Ads, Meta Ads and WhatsApp APIs and automated manual syncs; created the ad account balance alert via WhatsApp and n8n automations where an LLM interprets free-text messages.",
        "Built pages and applications in React, Next.js, TypeScript and Tailwind, focused on performance and technical SEO, with forms and conversion events (GA4 and GTM) integrated into sales systems; created a WhatsApp bot and integrations with external APIs.",
      ], tags: ["Next.js", "NestJS", "Python", "n8n", "Meta Ads", "AWS"] },
    { logo: "alplatech", start: "Nov 2024", end: "Sep 2025", company: "ALPLATECH (university startup)", role: "Full Stack Software Engineer", description: "Custom web systems and e-commerce for companies, from requirements to deploy, with Next.js, React, TypeScript, Node.js, Express and PostgreSQL; digitized paper and spreadsheet processes and integrated Shopify and WordPress when the client needed.", tags: ["React", "Node.js", "PostgreSQL", "APIs", "WordPress"] },
    { logo: "games", start: "Jan 2024", end: "Aug 2024", company: "Studio Games Franchising", role: "IT & Automation Technician", description: "Python scripts that update games and apps automatically when the machines power on at night; fixes to the access system; administration of the local network and the machine fleet.", tags: ["Python", "Networking", "Automation"] },
    { logo: "person", start: "Dec 2022", end: "Jan 2024", company: "Self-employed", role: "Freelance Web Developer", description: "Websites and online stores for small businesses, in WordPress, PHP, React and Node.js, from client requirements to publishing and maintenance.", tags: ["WordPress", "PHP", "React", "Node.js"] },
  ],
};

export const caseStudies: Record<Language, CaseStudy[]> = {
  pt: [
    {
      id: "abajur",
      number: "01",
      title: "Abajur",
      owner: "PROJETO PRÓPRIO",
      category: "IA · APP DESKTOP",
      description: "App desktop que mostra, ao vivo, um time de 41 agentes do Claude Code trabalhando num escritório em pixel art, com controle, replay e métricas.",
      result: "~144 fps · milhares de testes · instalador para Windows",
      tags: ["Electron", "Next.js", "Rust", "Claude Agent SDK", "SQLite"],
      modalTitle: "Abajur + time de 41 agentes de IA",
      modalCategory: "01 / PROJETO PRÓPRIO / IA & DESKTOP",
      summary: "Um time de 41 agentes do Claude Code organizado como uma empresa de software, e o app desktop que mostra esse time trabalhando ao vivo, num escritório isométrico em pixel art.",
      media: {
        kind: "video",
        src: "/cases/abajur.webm",
        fallback: "/cases/abajur.mp4",
        poster: "/cases/abajur-poster.webp",
        alt: "Escritório em pixel art do Abajur com agentes trabalhando nas mesas",
        caption: "Replay de uma sessão real: cada personagem é um agente, e o balão mostra o que ele está fazendo.",
      },
      challenge: [
        "Acompanhar vários agentes pelo terminal é trabalhar às cegas: não dá para ver quem travou, quem pediu permissão ou quanto cada sessão custou.",
        "Com 41 agentes em camadas (TechLead, leads e especialistas), entender quem está fazendo o quê exige ler logs longos.",
        "Para intervir era preciso esperar o turno do agente acabar.",
      ],
      solution: "Organizei um time de 41 agentes: um TechLead que faz as perguntas, monta o plano e delega para 10 leads (frontend, backend, dados, infra, design, QA, segurança, mobile, vídeo e mídia social), cada um com 3 especialistas. Depois o próprio time construiu, sob minha direção, o Abajur: um app desktop que recebe os eventos por hooks globais do Claude Code e mostra tudo num escritório em pixel art, ao vivo, com controle total das sessões.",
      stack: [
        ["Desktop", "Electron · Next.js (export estático) · React 19 · Tailwind CSS"],
        ["Hooks e controle", "Rust (named pipe autenticado) · TypeScript"],
        ["IA", "Claude Agent SDK · hooks do Claude Code · 41 agentes em 3 camadas"],
        ["Dados e qualidade", "SQLite local · segredos mascarados · Vitest · Playwright · testes de desempenho"],
      ],
      modules: [
        ["Escritório ao vivo", "Cada agente na sua mesa, com a tarefa atual, as ferramentas usadas, o briefing e o relatório."],
        ["Controle do time", "Mandar mensagem a um agente, pausar, retomar, parar e aprovar permissões sem abrir o terminal."],
        ["Replay e métricas", "Execuções passadas com linha do tempo, tokens, tempo, ações e gargalos."],
        ["Time de 41 agentes", "Questionário, plano, execução em ondas e gates de QA e segurança, com instalador e validador."],
      ],
      role: [
        "Produto, arquitetura e decisões técnicas do app e do time.",
        "Desenho dos 41 agentes, do protocolo de delegação e dos padrões técnicos.",
        "Direção e revisão do trabalho dos agentes, onda a onda.",
        "Empacotamento e instalador para Windows.",
      ],
      impact: [
        "Cena a ~144 fps, medida no p50.",
        "Milhares de testes automatizados entre app, hooks, dados e interface.",
        "Ingestão de 3 mil eventos por segundo; métricas sobre 1 milhão de eventos em 107 ms (p95).",
        "Nenhum evento perdido com o app fechado, graças ao spool local.",
      ],
    },
    {
      id: "lusa",
      number: "02",
      title: "Ecossistema de doações",
      owner: "LUSA BRASIL",
      category: "APP · API · PAINEL",
      description: "App de doação para iOS e Android, API central e painel web com checkout próprio, ligados a uma infraestrutura de pagamentos com failover entre gateways.",
      result: "Em produção nas lojas · Pix e Pix Automático · failover entre gateways",
      tags: ["React Native", "Expo", "NestJS", "MongoDB", "Next.js", "Pix"],
      modalTitle: "Ecossistema de doações da LUSA",
      modalCategory: "02 / LUSA BRASIL / APP, API & PAINEL",
      summary: "O app onde o doador acompanha as ONGs que ajuda, a API que guarda tudo e o painel onde a LUSA e cada ONG gerenciam campanhas, animais, repasses e doações.",
      challenge: [
        "Doações espalhadas por páginas e gateways diferentes, sem uma visão única do doador.",
        "ONGs sem um lugar próprio para publicar animais, notícias e prestar contas.",
        "Queda de um gateway de pagamento significava campanha parada.",
      ],
      solution: "O ecossistema tem três clientes sobre uma API única: o app do doador e do admin de ONG, o painel web da LUSA e das ONGs, e o checkout público de doação. Por baixo, há a infraestrutura de pagamentos e conversão: um pacote de gateway com failover entre provedores e um pipeline de webhooks que confirma a doação e envia o evento de conversão para as plataformas de anúncio.",
      stack: [
        ["Mobile", "React Native · Expo · Expo Router · EAS Update · notificações push"],
        ["Backend", "NestJS · MongoDB · JWT · Swagger"],
        ["Web", "Next.js · Tailwind CSS · ApexCharts · Angular (painel de conversão)"],
        ["Pagamentos e conversão", "Pix · Pix Automático · failover entre gateways · Facebook CAPI · Utmify"],
      ],
      modules: [
        ["App do doador", "Feed das ONGs, adoção, apadrinhamento, transparência dos repasses e sequência de dias com pontos."],
        ["Área da ONG", "Cadastro de animais, posts, voluntários e acompanhamento dos repasses recebidos."],
        ["Painel da LUSA", "Doações, alocação de repasses, aprovação de ONGs, analytics de navegação e downloads das lojas."],
        ["Pagamentos", "Pix avulso e mensal, failover entre gateways, status do pagamento e Pix pendente."],
      ],
      role: [
        "Entrei com a API já em produção e atuei na equipe que evolui API, app e painel.",
        "Participei do pacote de gateway com failover e do pipeline de webhooks e conversão.",
        "Desenvolvi telas do painel e do checkout de doação.",
        "Deploy e sustentação em produção, na AWS.",
      ],
      impact: [
        "App publicado para iOS e Android, com atualizações sem nova versão na loja.",
        "Uma API atendendo app, painel, checkout e os webhooks dos gateways.",
        "Campanha continua recebendo mesmo quando um gateway cai.",
        "Conversões confirmadas no servidor chegando às plataformas de anúncio.",
      ],
    },
    {
      id: "icharity",
      number: "03",
      title: "iCharity",
      owner: "LUSA BRASIL",
      category: "PAGAMENTOS · FINTECH",
      description: "Plataforma de doações para ONGs com gateway próprio: split na origem para a ONG receber 100%, razão contábil e conciliação automática.",
      result: "100% para a ONG · conciliação automática · ~400 testes",
      tags: ["Laravel", "PHP", "PostgreSQL", "Pix Automático", "Webhooks"],
      modalTitle: "iCharity — a ONG recebe 100%",
      modalCategory: "03 / LUSA BRASIL / PAGAMENTOS",
      summary: "Plataforma de doações no estilo GoFundMe com gateway próprio. O dinheiro cai direto na conta da ONG e a taxa só existe se o doador escolher cobri-la.",
      media: {
        kind: "image",
        src: "/cases/icharity-split.webp",
        alt: "Diagrama do fluxo de doação da iCharity: doador, checkout, roteador de provedores, split para a ONG, webhook, razão contábil e conciliação",
        caption: "Fluxo do dinheiro e da confirmação: split na origem, webhook guardado bruto, razão só de acréscimo e conciliação com o provedor.",
      },
      challenge: [
        "Plataformas de doação ficam com uma parte do valor e a ONG espera dias pelo repasse.",
        "Webhook perdido vira doação paga que nunca aparece no painel.",
        "Conciliação feita à mão, em planilha, não fecha com o extrato.",
      ],
      solution: "A plataforma foi construída em Laravel com um gateway próprio: um roteador escolhe o provedor de Pix com fallback, e o split acontece na origem, então o valor da doação cai direto na conta da ONG. O checkout entra no site da ONG com uma linha de código. Todo webhook é guardado bruto antes de processar, o processamento é idempotente, e um razão contábil só de acréscimo registra cada movimento.",
      stack: [
        ["Backend", "Laravel · PHP 8.3 · Sanctum · filas"],
        ["Pagamentos", "Pix · Pix Automático · roteador de provedores com fallback · split na origem"],
        ["Dados", "PostgreSQL · razão contábil só de acréscimo, protegido por trigger"],
        ["Qualidade", "~400 testes · provedores simulados nos testes · CI com GitHub Actions"],
      ],
      modules: [
        ["Checkout incorporável", "Três estilos para o site da ONG, doação única ou mensal e a caixinha opcional de cobrir a taxa."],
        ["Cadastro de ONGs", "Documentos, análise pela equipe e abertura da conta de recebimento."],
        ["Razão e conciliação", "Lançamentos imutáveis, verificação diária de integridade e recuperação de webhooks perdidos."],
        ["Painel da ONG", "Doações, doadores mensais, funil de conversão, pixels de anúncio e avisos assinados para o site da ONG."],
      ],
      role: [
        "Front-end do checkout e dos painéis da ONG e da equipe.",
        "Integração com o Pix e o Pix Automático, junto com outro desenvolvedor.",
      ],
      impact: [
        "A ONG recebe 100% da doação, direto na conta dela.",
        "Taxa de R$ 5 só quando o doador escolhe cobrir; sem isso, a plataforma absorve o custo.",
        "Doação paga não se perde: a conciliação recupera o que o webhook não entregou.",
        "Cerca de 400 testes cobrindo pagamento, estorno, razão e avisos.",
      ],
    },
    {
      id: "hub",
      number: "04",
      title: "Hub Freelance",
      owner: "PROJETO PRÓPRIO",
      category: "PROSPECÇÃO · IA",
      description: "Ferramenta que busca empresas no Google Places, lê o site, encontra o CNPJ, mede o PageSpeed, pontua a oportunidade e escreve a proposta com IA.",
      result: "Lista de leads pontuados em minutos · abre com dois cliques",
      tags: ["Next.js", "BullMQ", "Redis", "PostgreSQL", "Claude API", "Docker"],
      modalTitle: "Hub Freelance — prospecção com IA",
      modalCategory: "04 / PROJETO PRÓPRIO / AUTOMAÇÃO",
      summary: "Caçador de leads, pipeline e propostas para freelancer: você escolhe região, nicho e serviço, e o hub entrega a lista pronta para abordar 1:1 pelo WhatsApp.",
      challenge: [
        "Prospectar à mão é lento: buscar empresas, abrir cada site, achar o CNPJ e avaliar se vale a abordagem.",
        "Sem critério, a lista mistura empresas que já têm site bom com as que realmente precisam do serviço.",
        "Escrever cada primeira mensagem e cada proposta do zero consome o dia.",
      ],
      solution: "Construí um hub que roda localmente e abre com dois cliques. Ele busca no Google Places, coloca cada empresa numa fila de enriquecimento que lê o site (contatos, plataforma, HTTPS, CNPJ no rodapé), consulta o cadastro do CNPJ e mede o PageSpeed no celular. Cada lead recebe notas de 0 a 100 por serviço, e a IA resume a empresa e escreve a primeira mensagem e a proposta.",
      stack: [
        ["App", "Next.js · React · Zod"],
        ["Filas e dados", "BullMQ · Redis · PostgreSQL com PostGIS · Drizzle ORM"],
        ["Coleta", "Google Places API · PageSpeed Insights API · crawler com Cheerio"],
        ["IA e infra", "Claude API · Docker Compose · atalho de inicialização no Windows"],
      ],
      modules: [
        ["Busca e mapa", "Região, nicho e serviço; resultados ordenados por nota, com mapa e ações em lote."],
        ["Ficha do lead", "Notas, presença digital, CNPJ, contatos, resumo da IA e histórico."],
        ["Pipeline", "Kanban de novo a fechado, follow-ups do dia e limite diário de abordagens."],
        ["Propostas", "Preço sugerido, escopo, perguntas, alertas e texto pronto para enviar."],
      ],
      role: [
        "Produto, arquitetura e desenvolvimento de ponta a ponta.",
        "Regras de pontuação, com pesos editáveis.",
        "Respeito a opt-out e exclusão automática de leads descartados após 6 meses.",
      ],
      impact: [
        "Lista de leads pontuados e com contato válido em minutos, em vez de horas.",
        "Primeira mensagem e proposta escritas pela IA, revisadas antes de enviar.",
        "Abordagem 1:1 pelo WhatsApp, sem disparo em massa.",
      ],
    },
    {
      id: "bitenglish",
      number: "05",
      title: "BitEnglish",
      owner: "PROJETO PRÓPRIO",
      category: "EDTECH · PWA",
      description: "PWA gratuito e mobile-first para adultos aprenderem vocabulário de inglês com mini-jogos em pixel art, XP, sequência de dias, rankings e chat entre alunos.",
      result: "12 mini-jogos em pixel art · ~600 palavras do A1 ao B1 · ranking de turmas",
      tags: ["Next.js", "Supabase", "PostgreSQL", "PWA", "Tailwind CSS"],
      modalTitle: "BitEnglish — inglês um bit por dia",
      modalCategory: "05 / PROJETO PRÓPRIO / EDTECH",
      summary: "Um PWA gratuito para aprender vocabulário de inglês \"um bit por dia\": mini-jogos curtos em pixel art, XP, sequência de dias, conquistas, ranking de pessoas e turmas e um chat em inglês entre os alunos.",
      media: {
        kind: "image",
        src: "/cases/bitenglish-telas.webp",
        alt: "Telas do BitEnglish: início, jogo da memória, ranking de turmas e gestão de turmas",
        caption: "Início, jogo da memória, ranking de turmas e gestão de turmas, com a identidade em pixel art do próprio app.",
      },
      challenge: [
        "Apps de vocabulário parecem lição de casa, e a maioria dos adultos desiste nas primeiras semanas.",
        "Professores não tinham um jeito simples de juntar alunos em turmas e acompanhar o progresso.",
        "Ferramentas com jogos e ranking costumam ser pagas ou cheias de anúncios.",
      ],
      solution: "Construí um único app Next.js full-stack hospedado na Vercel, com o Supabase cuidando de banco, autenticação e tempo real. Cada etapa da trilha do A1 ao B1 é jogada por mini-jogos com as palavras dela, e a revisão espaçada traz de volta as que o aluno errou. Os alunos entram em turmas, disputam o ranking da semana e praticam num chat moderado. O dono administra pessoas, turmas, conteúdo e moderação numa área admin dentro do próprio app. Toda a identidade visual (logo, mascote, ícones, conquistas e animações) foi desenhada em pixel art para o projeto.",
      stack: [
        ["App", "Next.js (App Router) · React · TypeScript · Tailwind CSS · PWA"],
        ["Dados e auth", "Supabase · PostgreSQL com RLS · Auth · Realtime"],
        ["Conteúdo e IA", "~600 palavras do A1 ao B1 geradas com IA · tutor com Claude atrás de flag"],
        ["Qualidade e infra", "Vercel · Vitest · Playwright · stack de custo zero"],
      ],
      modules: [
        ["12 mini-jogos", "Memória, caça-palavras, forca, palavras cruzadas e mais 8, todos com as palavras de cada etapa."],
        ["Trilha e revisão", "Níveis divididos em etapas, meta diária e revisão espaçada das palavras erradas."],
        ["Gamificação", "XP, sequência de dias, conquistas e ranking semanal de pessoas e turmas."],
        ["Turmas e admin", "Área do professor para criar turmas, acompanhar alunos, gerenciar conteúdo e moderar o chat."],
      ],
      role: [
        "Produto, arquitetura e desenvolvimento full stack.",
        "Modelagem com segurança por linha (RLS) no Supabase.",
        "Identidade em pixel art: logo, mascote, 64 ícones, conquistas e emblemas de turma.",
      ],
      impact: [
        "Aprender vira jogo, em sessões de poucos minutos por dia.",
        "As turmas competem entre si, o que faz os alunos voltarem.",
        "Gratuito para os alunos, rodando numa infraestrutura de custo zero.",
      ],
    },
    {
      id: "harbor",
      number: "06",
      title: "Harbor VTS",
      owner: "PROJETO PRÓPRIO",
      category: "TEMPO REAL · MARÍTIMO",
      description: "Console de monitoramento de tráfego marítimo no estilo VTS: recebe dados AIS, processa por Kafka, guarda em PostGIS e mostra navios, alertas de colisão e playback num mapa web.",
      result: "~2.400 msg/s no processamento · 500 clientes WebSocket · ~110 fps com 5 mil navios",
      tags: ["Python", "Kafka", "PostGIS", "FastAPI", "React"],
      modalTitle: "Harbor VTS — tráfego marítimo em tempo real",
      modalCategory: "06 / PROJETO PRÓPRIO / TEMPO REAL & MARÍTIMO",
      summary: "Um sistema no estilo VTS (Vessel Traffic Service, o serviço que controla o tráfego de navios num porto): ingere posições AIS, calcula risco de colisão (CPA/TCPA), avisa quando um navio entra em zona restrita e permite rever o tráfego dos últimos minutos, tudo num mapa que não trava com milhares de navios.",
      media: {
        kind: "image",
        src: "/cases/harbor-vts.webp",
        alt: "Console do Harbor VTS com navios no Porto de Santos, alertas de colisão e zonas no mapa",
        caption: "Tráfego simulado do Porto de Santos, com zonas, alertas de risco de colisão e o painel do navio.",
      },
      challenge: [
        "Posições chegam o tempo todo e fora de ordem; o sistema não pode duplicar nem perder dado quando algo reinicia.",
        "Um mapa com milhares de navios atualizando a cada segundo derruba o navegador se cada mensagem re-renderiza a tela.",
        "Alerta de colisão precisa ser matematicamente correto e não pode virar uma enxurrada de avisos repetidos.",
      ],
      solution: "Montei um pipeline de eventos: um simulador (ou a fonte AIS real) publica no Kafka, um processador valida cada mensagem contra contratos JSON e grava no PostGIS de forma idempotente, e um motor de alertas calcula CPA/TCPA e entrada em zonas. A API em FastAPI entrega REST e um WebSocket que envia no máximo um quadro por segundo por cliente, e o mapa em MapLibre + deck.gl aplica as atualizações por quadro, fora do ciclo do React. A demo roda com o front na Vercel e o back end numa VPS com HTTPS.",
      stack: [
        ["Back end", "Python 3.12 · FastAPI · asyncio · aiokafka · SQLAlchemy 2 · Alembic · Pydantic v2"],
        ["Dados e eventos", "Apache Kafka (KRaft) · PostgreSQL 16 + PostGIS · partições por dia · índices GiST e BRIN"],
        ["Front end", "React 19 · TypeScript · MapLibre GL · deck.gl · TanStack Query · Jotai · Tailwind CSS"],
        ["Qualidade e infra", "pytest + testcontainers · Vitest · Playwright · k6 · Docker Compose · Caddy · GitHub Actions"],
      ],
      modules: [
        ["Ingestão e simulador", "Fonte AIS real (Golfo da Finlândia) ou simulador determinístico do Porto de Santos, com rotas sobre o estuário real."],
        ["Processamento idempotente", "Validação por contrato, retentativa, fila de mensagens com falha (DLQ) e última posição que nunca regride."],
        ["Alertas", "Risco de colisão por CPA/TCPA, zonas restritas, limite de velocidade e perda de sinal, com deduplicação."],
        ["Mapa e playback", "Mapa ao vivo, trilha do navio e replay dos últimos minutos com linha do tempo e velocidade 1x/10x/60x."],
      ],
      role: [
        "Arquitetura, modelagem de dados e todas as decisões técnicas, registradas em 8 ADRs.",
        "Back end, pipeline Kafka, motor de alertas e API, do contrato do evento à tela.",
        "Testes em três níveis, carga com k6 e medição de desempenho das consultas.",
        "Deploy em produção: Vercel para o front, VPS com Caddy e HTTPS para o back end.",
      ],
      impact: [
        "~2.400 mensagens por segundo no processador, em uma única instância.",
        "500 clientes WebSocket simultâneos sem quadro perdido (p95 de conexão de 31 ms).",
        "Mapa a ~110 fps com 5 mil navios; consulta de área em 0,4 ms com índice GiST (23 ms sem).",
        "Mais de 500 testes automatizados, incluindo 10 de ponta a ponta contra a stack real.",
      ],
      links: [
        { label: "Demo ao vivo", href: "https://harbor-vts.vercel.app" },
        { label: "Código no GitHub", href: "https://github.com/igorcardos0/harbor-vts" },
      ],
    },
  ],
  en: [
    {
      id: "abajur",
      number: "01",
      title: "Abajur",
      owner: "PERSONAL PROJECT",
      category: "AI · DESKTOP APP",
      description: "Desktop app that shows, live, a team of 41 Claude Code agents working in a pixel art office, with control, replay and metrics.",
      result: "~144 fps · thousands of tests · Windows installer",
      tags: ["Electron", "Next.js", "Rust", "Claude Agent SDK", "SQLite"],
      modalTitle: "Abajur + a team of 41 AI agents",
      modalCategory: "01 / PERSONAL PROJECT / AI & DESKTOP",
      summary: "A team of 41 Claude Code agents organized like a software company, and the desktop app that shows this team working live in an isometric pixel art office.",
      media: {
        kind: "video",
        src: "/cases/abajur.webm",
        fallback: "/cases/abajur.mp4",
        poster: "/cases/abajur-poster.webp",
        alt: "Abajur pixel art office with agents working at their desks",
        caption: "Replay of a real session: each character is an agent, and the speech bubble shows what it is doing.",
      },
      challenge: [
        "Following several agents in the terminal means working blind: you can't see who got stuck, who asked for permission or how much each session cost.",
        "With 41 agents in layers (TechLead, leads and specialists), knowing who is doing what requires reading long logs.",
        "To step in, you had to wait for the agent's turn to finish.",
      ],
      solution: "I organized a team of 41 agents: a TechLead that asks the questions, writes the plan and delegates to 10 leads (frontend, backend, data, infra, design, QA, security, mobile, video and social media), each with 3 specialists. Then the team itself built Abajur under my direction: a desktop app that receives events through global Claude Code hooks and shows everything live in a pixel art office, with full control of the sessions.",
      stack: [
        ["Desktop", "Electron · Next.js (static export) · React 19 · Tailwind CSS"],
        ["Hooks & control", "Rust (authenticated named pipe) · TypeScript"],
        ["AI", "Claude Agent SDK · Claude Code hooks · 41 agents in 3 layers"],
        ["Data & quality", "Local SQLite · masked secrets · Vitest · Playwright · performance tests"],
      ],
      modules: [
        ["Live office", "Each agent at its desk, with its current task, tools used, briefing and report."],
        ["Team control", "Message an agent, pause, resume, stop and approve permissions without opening the terminal."],
        ["Replay & metrics", "Past runs with a timeline, tokens, time, actions and bottlenecks."],
        ["41-agent team", "Questionnaire, plan, execution in waves and QA and security gates, with installer and validator."],
      ],
      role: [
        "Product, architecture and technical decisions for the app and the team.",
        "Design of the 41 agents, the delegation protocol and the technical standards.",
        "Directing and reviewing the agents' work, wave by wave.",
        "Packaging and Windows installer.",
      ],
      impact: [
        "Scene at ~144 fps, measured at p50.",
        "Thousands of automated tests across app, hooks, data and UI.",
        "Ingestion of 3,000 events per second; metrics over 1 million events in 107 ms (p95).",
        "No events lost while the app is closed, thanks to a local spool.",
      ],
    },
    {
      id: "lusa",
      number: "02",
      title: "Donation ecosystem",
      owner: "LUSA BRASIL",
      category: "APP · API · DASHBOARD",
      description: "Donation app for iOS and Android, a central API and a web dashboard with its own checkout, backed by a payment infrastructure with gateway failover.",
      result: "Live on the app stores · Pix and recurring Pix · gateway failover",
      tags: ["React Native", "Expo", "NestJS", "MongoDB", "Next.js", "Pix"],
      modalTitle: "LUSA donation ecosystem",
      modalCategory: "02 / LUSA BRASIL / APP, API & DASHBOARD",
      summary: "The app where donors follow the NGOs they support, the API that stores everything, and the dashboard where LUSA and each NGO manage campaigns, animals, payouts and donations.",
      challenge: [
        "Donations spread across different pages and gateways, with no single view of the donor.",
        "NGOs had no place of their own to publish animals and news and report on spending.",
        "A payment gateway outage meant a stalled campaign.",
      ],
      solution: "The ecosystem has three clients on top of a single API: the donor and NGO admin app, the LUSA and NGO web dashboard, and the public donation checkout. Underneath sits the payment and conversion infrastructure: a gateway package with failover between providers and a webhook pipeline that confirms the donation and sends the conversion event to ad platforms.",
      stack: [
        ["Mobile", "React Native · Expo · Expo Router · EAS Update · push notifications"],
        ["Backend", "NestJS · MongoDB · JWT · Swagger"],
        ["Web", "Next.js · Tailwind CSS · ApexCharts · Angular (conversion dashboard)"],
        ["Payments & conversion", "Pix · recurring Pix · gateway failover · Facebook CAPI · Utmify"],
      ],
      modules: [
        ["Donor app", "NGO feed, adoption, sponsorship, payout transparency and a daily streak with points."],
        ["NGO area", "Animals, posts, volunteers and tracking of received payouts."],
        ["LUSA dashboard", "Donations, payout allocation, NGO approval, navigation analytics and app store downloads."],
        ["Payments", "One-off and monthly Pix, gateway failover, payment status and pending Pix."],
      ],
      role: [
        "Joined with the API already in production and worked on the team that evolves API, app and dashboard.",
        "Took part in the gateway package with failover and the webhook and conversion pipeline.",
        "Developed dashboard pages and the donation checkout.",
        "Deploy and production support, on AWS.",
      ],
      impact: [
        "App published for iOS and Android, with updates that skip a new store release.",
        "One API serving the app, dashboard, checkout and gateway webhooks.",
        "Campaigns keep receiving donations even when a gateway goes down.",
        "Server-confirmed conversions reaching the ad platforms.",
      ],
    },
    {
      id: "icharity",
      number: "03",
      title: "iCharity",
      owner: "LUSA BRASIL",
      category: "PAYMENTS · FINTECH",
      description: "Donation platform for NGOs with its own payment gateway: split at source so the NGO receives 100%, a ledger and automatic reconciliation.",
      result: "100% to the NGO · automatic reconciliation · ~400 tests",
      tags: ["Laravel", "PHP", "PostgreSQL", "Recurring Pix", "Webhooks"],
      modalTitle: "iCharity — the NGO receives 100%",
      modalCategory: "03 / LUSA BRASIL / PAYMENTS",
      summary: "A GoFundMe-style donation platform with its own payment gateway. The money goes straight to the NGO's account, and the fee only exists if the donor chooses to cover it.",
      media: {
        kind: "image",
        src: "/cases/icharity-split.webp",
        alt: "Diagram of the iCharity donation flow: donor, checkout, provider router, split to the NGO, webhook, ledger and reconciliation",
        caption: "Money and confirmation flow (in Portuguese): split at source, raw webhook storage, append-only ledger and reconciliation with the provider.",
      },
      challenge: [
        "Donation platforms keep part of the amount, and the NGO waits days for the payout.",
        "A lost webhook becomes a paid donation that never shows up in the dashboard.",
        "Manual reconciliation in spreadsheets never matches the bank statement.",
      ],
      solution: "The platform was built in Laravel with its own gateway: a router picks the Pix provider with fallback, and the split happens at source, so the donation goes straight to the NGO's account. The checkout goes into the NGO's website with one line of code. Every webhook is stored raw before processing, processing is idempotent, and an append-only ledger records every movement.",
      stack: [
        ["Backend", "Laravel · PHP 8.3 · Sanctum · queues"],
        ["Payments", "Pix · recurring Pix · provider router with fallback · split at source"],
        ["Data", "PostgreSQL · append-only ledger protected by a trigger"],
        ["Quality", "~400 tests · simulated providers in tests · CI with GitHub Actions"],
      ],
      modules: [
        ["Embeddable checkout", "Three styles for the NGO's site, one-off or monthly donation and the optional cover-the-fee box."],
        ["NGO onboarding", "Documents, team review and opening of the payout account."],
        ["Ledger & reconciliation", "Immutable entries, daily integrity check and recovery of lost webhooks."],
        ["NGO dashboard", "Donations, monthly donors, conversion funnel, ad pixels and signed notifications to the NGO's site."],
      ],
      role: [
        "Front end of the checkout and of the NGO and staff dashboards.",
        "Integration with Pix and recurring Pix, together with another developer.",
      ],
      impact: [
        "The NGO receives 100% of the donation, straight into its account.",
        "A R$ 5 fee only when the donor chooses to cover it; otherwise the platform absorbs the cost.",
        "Paid donations are never lost: reconciliation recovers what the webhook didn't deliver.",
        "About 400 tests covering payments, refunds, ledger and notifications.",
      ],
    },
    {
      id: "hub",
      number: "04",
      title: "Hub Freelance",
      owner: "PERSONAL PROJECT",
      category: "PROSPECTING · AI",
      description: "Tool that searches businesses on Google Places, reads their website, finds the company ID, measures PageSpeed, scores the opportunity and writes the proposal with AI.",
      result: "Scored lead list in minutes · opens with two clicks",
      tags: ["Next.js", "BullMQ", "Redis", "PostgreSQL", "Claude API", "Docker"],
      modalTitle: "Hub Freelance — AI-powered prospecting",
      modalCategory: "04 / PERSONAL PROJECT / AUTOMATION",
      summary: "Lead finder, pipeline and proposals for freelancers: you pick the region, niche and service, and the hub delivers a ready list to reach out to one by one on WhatsApp.",
      challenge: [
        "Prospecting by hand is slow: finding businesses, opening each site, looking up the company ID and judging whether it's worth reaching out.",
        "Without criteria, the list mixes businesses that already have a good site with the ones that actually need the service.",
        "Writing every first message and proposal from scratch eats the whole day.",
      ],
      solution: "I built a hub that runs locally and opens with two clicks. It searches Google Places and puts each business into an enrichment queue that reads the website (contacts, platform, HTTPS, company ID in the footer), checks the company registry and measures mobile PageSpeed. Each lead gets 0–100 scores per service, and the AI summarizes the business and writes the first message and the proposal.",
      stack: [
        ["App", "Next.js · React · Zod"],
        ["Queues & data", "BullMQ · Redis · PostgreSQL with PostGIS · Drizzle ORM"],
        ["Collection", "Google Places API · PageSpeed Insights API · Cheerio crawler"],
        ["AI & infra", "Claude API · Docker Compose · Windows launch shortcut"],
      ],
      modules: [
        ["Search & map", "Region, niche and service; results sorted by score, with a map and bulk actions."],
        ["Lead profile", "Scores, digital presence, company ID, contacts, AI summary and history."],
        ["Pipeline", "Kanban from new to closed, daily follow-ups and a daily outreach limit."],
        ["Proposals", "Suggested price, scope, questions, warnings and ready-to-send text."],
      ],
      role: [
        "Product, architecture and end-to-end development.",
        "Scoring rules with editable weights.",
        "Opt-out handling and automatic deletion of discarded leads after 6 months.",
      ],
      impact: [
        "A list of scored leads with valid contacts in minutes instead of hours.",
        "First message and proposal written by AI and reviewed before sending.",
        "One-to-one outreach on WhatsApp, no mass messaging.",
      ],
    },
    {
      id: "bitenglish",
      number: "05",
      title: "BitEnglish",
      owner: "PERSONAL PROJECT",
      category: "EDTECH · PWA",
      description: "Free, mobile-first PWA for Brazilian adults to learn English vocabulary through pixel art mini-games, with XP, streaks, rankings and a student chat.",
      result: "12 pixel art mini-games · ~600 words A1→B1 · class rankings",
      tags: ["Next.js", "Supabase", "PostgreSQL", "PWA", "Tailwind CSS"],
      modalTitle: "BitEnglish — English one bit a day",
      modalCategory: "05 / PERSONAL PROJECT / EDTECH",
      summary: "A free PWA to learn English vocabulary \"one bit a day\": short pixel art mini-games, XP, streaks, achievements, rankings for students and classes, and a chat in English between learners.",
      media: {
        kind: "image",
        src: "/cases/bitenglish-telas.webp",
        alt: "BitEnglish screens: home, memory game, class ranking and class admin",
        caption: "Home, memory game, class ranking and class admin, all in the app's own pixel art identity.",
      },
      challenge: [
        "Vocabulary apps feel like homework, and most adult learners quit in the first weeks.",
        "Teachers had no simple way to group students into classes and follow their progress.",
        "Learning tools with games and rankings are usually paid or full of ads.",
      ],
      solution: "I built a single full-stack Next.js app hosted on Vercel with Supabase for the database, authentication and realtime. Each stage of the A1→B1 track is played through mini-games about its words, and spaced review brings back the ones the learner got wrong. Students join classes, compete in weekly rankings and practice in a moderated chat. The owner manages people, classes, content and moderation in an admin area inside the same app. The whole visual identity — logo, mascot, icons, achievements and animations — was designed in pixel art for the project.",
      stack: [
        ["App", "Next.js (App Router) · React · TypeScript · Tailwind CSS · PWA"],
        ["Data & auth", "Supabase · PostgreSQL with RLS · Auth · Realtime"],
        ["Content & AI", "~600 words A1→B1 generated with AI · Claude tutor behind a feature flag"],
        ["Quality & infra", "Vercel · Vitest · Playwright · zero-cost stack"],
      ],
      modules: [
        ["12 mini-games", "Memory, word search, hangman, crossword and 8 more, all built on each stage's words."],
        ["Track and review", "Levels split into stages, daily goal and spaced review of missed words."],
        ["Gamification", "XP, daily streak, achievements and weekly rankings for people and classes."],
        ["Classes and admin", "Teacher area to create classes, follow students, manage content and moderate the chat."],
      ],
      role: [
        "Product, architecture and full stack development.",
        "Data model with row-level security in Supabase.",
        "Pixel art identity: logo, mascot, 64 icons, achievements and class badges.",
      ],
      impact: [
        "Learning that feels like a game, in sessions of a few minutes a day.",
        "Classes compete with each other, which keeps students coming back.",
        "Free for learners, running on a zero-cost infrastructure.",
      ],
    },
    {
      id: "harbor",
      number: "06",
      title: "Harbor VTS",
      owner: "PERSONAL PROJECT",
      category: "REAL TIME · MARITIME",
      description: "Maritime traffic monitoring console in the style of a VTS: ingests AIS data, processes it through Kafka, stores it in PostGIS and shows vessels, collision alerts and playback on a web map.",
      result: "~2,400 msg/s processing · 500 WebSocket clients · ~110 fps with 5,000 vessels",
      tags: ["Python", "Kafka", "PostGIS", "FastAPI", "React"],
      modalTitle: "Harbor VTS — real-time maritime traffic",
      modalCategory: "06 / PERSONAL PROJECT / REAL TIME & MARITIME",
      summary: "A VTS-style system (Vessel Traffic Service, the service that controls ship traffic in a port): it ingests AIS positions, computes collision risk (CPA/TCPA), warns when a vessel enters a restricted zone and replays the last minutes of traffic, all on a map that stays smooth with thousands of vessels.",
      media: {
        kind: "image",
        src: "/cases/harbor-vts.webp",
        alt: "Harbor VTS console with vessels in the Port of Santos, collision alerts and zones on the map",
        caption: "Simulated traffic of the Port of Santos, with zones, collision-risk alerts and the vessel panel.",
      },
      challenge: [
        "Positions arrive constantly and out of order; the system must not duplicate or lose data when something restarts.",
        "A map with thousands of vessels updating every second freezes the browser if every message re-renders the screen.",
        "A collision alert has to be mathematically correct and must not become a flood of repeated warnings.",
      ],
      solution: "I built an event pipeline: a simulator (or the real AIS source) publishes to Kafka, a processor validates each message against JSON contracts and writes to PostGIS idempotently, and an alert engine computes CPA/TCPA and zone entries. The FastAPI API serves REST and a WebSocket that sends at most one frame per second per client, and the MapLibre + deck.gl map applies updates per frame, outside the React render cycle. The demo runs with the front end on Vercel and the back end on a VPS with HTTPS.",
      stack: [
        ["Back end", "Python 3.12 · FastAPI · asyncio · aiokafka · SQLAlchemy 2 · Alembic · Pydantic v2"],
        ["Data & events", "Apache Kafka (KRaft) · PostgreSQL 16 + PostGIS · daily partitions · GiST and BRIN indexes"],
        ["Front end", "React 19 · TypeScript · MapLibre GL · deck.gl · TanStack Query · Jotai · Tailwind CSS"],
        ["Quality & infra", "pytest + testcontainers · Vitest · Playwright · k6 · Docker Compose · Caddy · GitHub Actions"],
      ],
      modules: [
        ["Ingestion & simulator", "Real AIS source (Gulf of Finland) or a deterministic Port of Santos simulator with routes over the real estuary."],
        ["Idempotent processing", "Contract validation, retries, a dead-letter queue and a last position that never goes backwards."],
        ["Alerts", "Collision risk by CPA/TCPA, restricted zones, speed limit and lost signal, with deduplication."],
        ["Map & playback", "Live map, vessel track and a replay of the last minutes with a timeline and 1x/10x/60x speed."],
      ],
      role: [
        "Architecture, data modeling and every technical decision, recorded in 8 ADRs.",
        "Back end, Kafka pipeline, alert engine and API, from the event contract to the screen.",
        "Three levels of tests, k6 load testing and query performance measurement.",
        "Production deploy: Vercel for the front end, a VPS with Caddy and HTTPS for the back end.",
      ],
      impact: [
        "~2,400 messages per second on a single processor instance.",
        "500 simultaneous WebSocket clients with no dropped frame (connect p95 of 31 ms).",
        "Map at ~110 fps with 5,000 vessels; area query in 0.4 ms with a GiST index (23 ms without).",
        "Over 500 automated tests, including 10 end-to-end tests against the real stack.",
      ],
      links: [
        { label: "Live demo", href: "https://harbor-vts.vercel.app" },
        { label: "Source on GitHub", href: "https://github.com/igorcardos0/harbor-vts" },
      ],
    },
  ],
};

export const deliveries: Record<Language, Delivery[]> = {
  pt: [
    { id: "regua", icon: "chart", title: "Régua de orçamento com IA", context: "LUSA Brasil", description: "Serviço em Docker que cruza o gasto de anúncios com a receita real e ajusta o orçamento por ROI, com travas de segurança e modo observação.", filters: ["lusa", "ia", "sistemas"] },
    { id: "gateway", icon: "layers", title: "Pacote de gateway de pagamentos", context: "LUSA Brasil", description: "Biblioteca TypeScript que conecta os sistemas aos provedores de Pix, com failover entre gateways, Pix Automático e erros tipados.", filters: ["lusa", "sistemas"] },
    { id: "taskflow", icon: "check", title: "TaskFlow", context: "LUSA Brasil", description: "Sistema de gestão de tarefas com aprovações, metas e cofre de acessos. API NestJS com Prisma e front Next.js no padrão BFF.", filters: ["lusa", "sistemas"] },
    { id: "atlas", icon: "layers", title: "Projeto Atlas", context: "V4 Company", description: "Plataforma interna que centralizou dados de operação, financeiro, comercial e mídia paga, antes espalhados em planilhas.", filters: ["sistemas", "ia"] },
  ],
  en: [
    { id: "regua", icon: "chart", title: "AI budget controller", context: "LUSA Brasil", description: "Docker service that matches ad spend with real revenue and adjusts budgets by ROI, with safety limits and an observation mode.", filters: ["lusa", "ia", "sistemas"] },
    { id: "gateway", icon: "layers", title: "Payment gateway package", context: "LUSA Brasil", description: "TypeScript library connecting our systems to Pix providers, with gateway failover, recurring Pix and typed errors.", filters: ["lusa", "sistemas"] },
    { id: "taskflow", icon: "check", title: "TaskFlow", context: "LUSA Brasil", description: "Task management system with approvals, goals and a credentials vault. NestJS API with Prisma and a Next.js front end using the BFF pattern.", filters: ["lusa", "sistemas"] },
    { id: "atlas", icon: "layers", title: "Atlas Project", context: "V4 Company", description: "Internal platform that centralized operations, finance, sales and paid media data that used to live in spreadsheets.", filters: ["sistemas", "ia"] },
  ],
};

const shortStudy = (s: Partial<CaseStudy> & Pick<CaseStudy, "id" | "modalTitle" | "modalCategory" | "summary">): CaseStudy => ({
  number: "", title: s.modalTitle, owner: "", category: "", description: "", result: "", tags: [],
  challenge: [], solution: "", stack: [], modules: [], role: [], impact: [], ...s,
});

export const deliveryStudies: Record<Language, CaseStudy[]> = {
  pt: [
    shortStudy({
      id: "regua", modalTitle: "Régua de orçamento com IA", modalCategory: "TAMBÉM PARTICIPEI / LUSA BRASIL",
      summary: "Uma vez por dia, a régua compara o gasto de cada campanha de Meta Ads com a receita que ela gerou no sistema de pagamentos e decide pausar, reduzir ou aumentar o orçamento.",
      challenge: ["Ajustar orçamento campanha a campanha, à mão, todos os dias.", "Campanha sem retorno continuava gastando até alguém perceber."],
      solution: "Automação em container Docker que cruza o gasto da Meta com a receita da LUSA, calcula o ROI por campanha e aplica a decisão dentro de travas de segurança. Um painel mostra o que a régua decidiu em cada rodada, e um fluxo n8n observa as decisões do gestor para a IA aprender com elas.",
      stack: [["Automação", "Node.js · Docker · n8n"], ["Integrações", "Meta Marketing API · sistema de pagamentos LUSA"], ["Painel", "Next.js · somente leitura"]],
      impact: ["Orçamento ajustado todo dia pelo ROI real, não pelo do Gerenciador de Anúncios.", "Modo observação para validar as decisões antes de agir."],
    }),
    shortStudy({
      id: "gateway", modalTitle: "Pacote de gateway de pagamentos", modalCategory: "TAMBÉM PARTICIPEI / LUSA BRASIL",
      summary: "Biblioteca TypeScript que conecta os sistemas de doação aos provedores de pagamento: Pix avulso, Pix Automático, failover entre gateways, acompanhamento do pagamento e Pix pendente.",
      challenge: ["Cada sistema falava com os provedores do seu jeito, com tratamento de erro duplicado.", "Quando um gateway caía, a doação falhava em vez de ir para outro provedor."],
      solution: "Toda a comunicação com os provedores fica isolada num pacote único, sem tela e sem React. O gateway ativo é escolhido pelo painel, a falha de um provedor aciona o próximo, e todo erro sai com um tipo, para cada sistema decidir a mensagem. Os opcionais só entram no build de quem os importa.",
      stack: [["Pacote", "TypeScript · tsup · ESM"], ["Pagamentos", "Pix · Pix Automático · múltiplos provedores com failover"], ["Qualidade", "Vitest com a rede simulada · nunca gera cobrança real em teste"]],
      impact: ["Um contrato único de pagamento para todos os sistemas.", "Queda de um provedor não derruba a doação."],
    }),
    shortStudy({
      id: "taskflow", modalTitle: "TaskFlow", modalCategory: "TAMBÉM PARTICIPEI / LUSA BRASIL",
      summary: "Gestor de tarefas dos sites de arrecadação da LUSA, com aprovações, metas, cronômetro, calendário, cofre de acessos, sugestões e notificações push.",
      solution: "Front em Next.js instalável (PWA) e API em NestJS com Prisma e MySQL. O navegador fala só com o Next, que repassa o JWT guardado em cookie httpOnly para a API (padrão BFF), então o token nunca fica exposto ao JavaScript.",
      stack: [["Front", "Next.js · React · PWA"], ["API", "NestJS · Prisma · MySQL · WebSockets"], ["Segurança", "BFF com cookie httpOnly · rate limiting"]],
      impact: ["Fluxo de aprovação das páginas num lugar só.", "Acessos dos sites guardados num cofre, fora de planilhas e conversas."],
    }),
  ],
  en: [
    shortStudy({
      id: "regua", modalTitle: "AI budget controller", modalCategory: "ALSO WORKED ON / LUSA BRASIL",
      summary: "Once a day, it compares each Meta Ads campaign's spend with the revenue it generated in the payment system and decides to pause, cut or scale its budget.",
      challenge: ["Adjusting budgets campaign by campaign, by hand, every day.", "Campaigns with no return kept spending until someone noticed."],
      solution: "A Docker automation that matches Meta spend with LUSA revenue, computes ROI per campaign and applies the decision within safety limits. A dashboard shows what it decided each round, and an n8n flow watches the media buyer's decisions so the AI can learn from them.",
      stack: [["Automation", "Node.js · Docker · n8n"], ["Integrations", "Meta Marketing API · LUSA payment system"], ["Dashboard", "Next.js · read-only"]],
      impact: ["Budgets adjusted daily by real ROI, not the Ads Manager estimate.", "Observation mode to validate decisions before acting."],
    }),
    shortStudy({
      id: "gateway", modalTitle: "Payment gateway package", modalCategory: "ALSO WORKED ON / LUSA BRASIL",
      summary: "TypeScript library connecting the donation systems to payment providers: one-off Pix, recurring Pix, gateway failover, payment tracking and pending Pix.",
      challenge: ["Each system talked to providers its own way, with duplicated error handling.", "When a gateway went down, the donation failed instead of moving to another provider."],
      solution: "All provider communication is isolated in a single package, with no UI and no React. The active gateway is chosen from the dashboard, a provider failure triggers the next one, and every error comes out typed so each system picks its own message. Optional parts are only bundled for whoever imports them.",
      stack: [["Package", "TypeScript · tsup · ESM"], ["Payments", "Pix · recurring Pix · multiple providers with failover"], ["Quality", "Vitest with a simulated network · never creates real charges in tests"]],
      impact: ["One payment contract for every system.", "A provider outage doesn't take donations down."],
    }),
    shortStudy({
      id: "taskflow", modalTitle: "TaskFlow", modalCategory: "ALSO WORKED ON / LUSA BRASIL",
      summary: "Task manager for LUSA's fundraising sites, with approvals, goals, timer, calendar, credentials vault, suggestions and push notifications.",
      solution: "Installable Next.js front end (PWA) and a NestJS API with Prisma and MySQL. The browser only talks to Next, which forwards the JWT stored in an httpOnly cookie to the API (BFF pattern), so the token is never exposed to JavaScript.",
      stack: [["Front", "Next.js · React · PWA"], ["API", "NestJS · Prisma · MySQL · WebSockets"], ["Security", "BFF with httpOnly cookie · rate limiting"]],
      impact: ["Page approval flow in one place.", "Site credentials kept in a vault, out of spreadsheets and chats."],
    }),
  ],
};

export const atlasCaseStudy: Record<Language, CaseStudy> = {
  pt: {
    id: "atlas",
    number: "05",
    title: "Projeto Atlas",
    owner: "V4 COMPANY",
    category: "INTELIGÊNCIA OPERACIONAL",
    description: "",
    result: "",
    tags: [],
    modalTitle: "Atlas — Plataforma Interna de Automação & Inteligência Operacional",
    modalCategory: "ESTUDO DE CASO / V4 COMPANY",
    summary: "Plataforma de inteligência e automação criada para transformar dados dispersos em decisões estratégicas, centralizando mídia paga, operação, performance comercial e monitoramento de clientes via WhatsApp.",
    challenge: [
      "Dados fragmentados em diversas plataformas e planilhas.",
      "Processos manuais de coleta e apresentação de resultados.",
      "Baixa visibilidade estratégica em tempo real para a diretoria.",
      "Dificuldade para mensurar eficiência da equipe e margem operacional por cliente.",
    ],
    solution: "O Atlas é uma plataforma interna em que atuei como um dos dois desenvolvedores. O backend começou em Laravel e evoluiu para uma arquitetura moderna baseada em serviços com Node.js, NestJS, Laravel 11 e Python/FastAPI, criando um hub centralizado para dados operacionais, financeiros, comerciais e de mídia.",
    stack: [
      ["Frontend", "Next.js · Tailwind CSS · Dashboards dinâmicos · Painéis para TVs corporativas"],
      ["Backend", "Node.js · NestJS · Laravel 11 · Python · FastAPI"],
      ["Dados & cache", "PostgreSQL via Supabase · MySQL · Redis"],
      ["Integrações", "Meta Marketing API · Google Ads API · Evolution API · Ekite"],
      ["Infraestrutura", "AWS (EC2, S3, IAM, CloudWatch) · Docker · CI/CD · Workers · Logs estruturados"],
    ],
    modules: [
      ["Inteligência de mídia paga", "Integração com Meta e Google Ads para ROAS, CPA, pacing de budget e performance em tempo real."],
      ["Eficiência operacional", "Cruzamento entre horas estimadas e realizadas, rentabilidade, margem operacional e capacidade por cliente e squad."],
      ["Dashboard comercial & telão", "Painéis em tempo real com metas, gamificação e transparência das métricas comerciais."],
      ["Monitoramento com IA", "Análise de sentimento em grupos de WhatsApp com Google Gemini, Health Score e alertas de risco."],
    ],
    role: [
      "Um dos dois desenvolvedores da plataforma.",
      "Desenvolvimento Full Stack, do banco relacional ao frontend em Next.js.",
      "Integração com APIs de mídia (Meta e Google Ads) e rotinas de ETL.",
      "Infraestrutura na AWS, deploy, filas com Redis, workers, Docker e CI/CD.",
    ],
    impact: [
      "Redução drástica do trabalho manual em controles e relatórios.",
      "Fonte única de verdade para o C-Level e a operação.",
      "Maior previsibilidade na entrega de projetos e no burn rate de campanhas.",
      "Evolução de planilhas isoladas para um ecossistema próprio de engenharia de software.",
    ],
  },
  en: {
    id: "atlas",
    number: "05",
    title: "Atlas Project",
    owner: "V4 COMPANY",
    category: "OPERATIONAL INTELLIGENCE",
    description: "",
    result: "",
    tags: [],
    modalTitle: "Atlas — Internal Automation & Operational Intelligence Platform",
    modalCategory: "CASE STUDY / V4 COMPANY",
    summary: "Intelligence and automation platform built to turn scattered data into strategic decisions, centralizing paid media, operations, sales performance and client monitoring via WhatsApp.",
    challenge: [
      "Data fragmented across many platforms and spreadsheets.",
      "Manual processes to collect and present results.",
      "Little real-time strategic visibility for leadership.",
      "Hard to measure team efficiency and operating margin per client.",
    ],
    solution: "Atlas is an internal platform where I was one of the two developers. The backend started in Laravel and evolved into a modern service-based architecture with Node.js, NestJS, Laravel 11 and Python/FastAPI, creating a central hub for operational, financial, sales and media data.",
    stack: [
      ["Frontend", "Next.js · Tailwind CSS · Dynamic dashboards · Office TV panels"],
      ["Backend", "Node.js · NestJS · Laravel 11 · Python · FastAPI"],
      ["Data & cache", "PostgreSQL via Supabase · MySQL · Redis"],
      ["Integrations", "Meta Marketing API · Google Ads API · Evolution API · Ekite"],
      ["Infrastructure", "AWS (EC2, S3, IAM, CloudWatch) · Docker · CI/CD · Workers · Structured logs"],
    ],
    modules: [
      ["Paid media intelligence", "Meta and Google Ads integration for ROAS, CPA, budget pacing and real-time performance."],
      ["Operational efficiency", "Estimated vs. actual hours, profitability, operating margin and capacity per client and squad."],
      ["Sales dashboard & TV wall", "Real-time panels with goals, gamification and transparent sales metrics."],
      ["AI monitoring", "Sentiment analysis of WhatsApp groups with Google Gemini, Health Score and risk alerts."],
    ],
    role: [
      "One of the two developers on the platform.",
      "Full stack development, from the relational database to the Next.js frontend.",
      "Integration with media APIs (Meta and Google Ads) and ETL routines.",
      "AWS infrastructure, deploy, Redis queues, workers, Docker and CI/CD.",
    ],
    impact: [
      "Drastic reduction of manual work in controls and reports.",
      "Single source of truth for leadership and operations.",
      "More predictable project delivery and campaign burn rate.",
      "From isolated spreadsheets to an in-house software ecosystem.",
    ],
  },
};
