// Single source of truth for the portfolio copy.
// Tone: sober, technical, concrete. Past tense for finished work. No numbers that are not verifiable.

export const person = {
  name: 'Igor de Souza Cardoso',
  shortName: 'Igor Cardoso',
  role: 'Engenheiro de Software · Back-end e Full Stack',
  tagline: 'Node.js, NestJS e TypeScript no dia a dia; Java no open source do Jenkins.',
  location: 'Indaiatuba, SP',
  email: 'dev.igordesouzacardoso@gmail.com',
  linkedin: 'https://www.linkedin.com/in/igor-s-cardoso',
  github: 'https://github.com/igorcardos0',
  githubLogin: 'igorcardos0',
  site: 'https://igorcardos0.github.io',
  available: true,
  photo: '/igor.webp', // avatar do GitHub (github.com/igorcardos0)
  resume: '/curriculo.pdf', // o botão só aparece quando public/curriculo.pdf existir
};

export type ExperienceGroup = { title?: string; items: string[] };

export type Experience = {
  role: string;
  company: string;
  period: string;
  start: string; // ISO month, for <time>
  end: string;
  summary: string;
  groups: ExperienceGroup[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: 'Engenheiro de Software Full Stack (Mid-level)',
    company: 'LUSA Brasil',
    period: 'jul/2026 – dez/2026',
    start: '2026-07',
    end: '2026-12',
    summary: 'Pagamentos, tracking e apps para as campanhas de doação de duas ONGs, numa operação de cerca de R$ 20 milhões por mês.',
    groups: [
      {
        title: 'Pagamentos',
        items: [
          'Fiz o onboarding técnico, a homologação e a integração de Stripe, Infopago, Woovi e PayPal, e contribuí para o failover automático entre provedores.',
          'Criei um pacote TypeScript de gateway de pagamento, com erros tipados, reutilizado entre os sites.',
          'Implementei a confirmação de pagamento por webhooks.',
          'Participei do desenvolvimento da iCharity, plataforma de doações com gateway próprio, no front-end e no Pix.',
        ],
      },
      {
        title: 'Sites e conversão',
        items: [
          'Migrei 10 sites de ONGs de WordPress para Next.js, preservando URLs e identidade visual, com foco em Core Web Vitals. As novas páginas contribuíram para um aumento reportado de 16% na receita mensal da SOS Animal Help.',
          'Refiz o painel de webhooks que confirma as doações e envia eventos para Meta Conversions API, Google Ads, GA4 e Utmify.',
        ],
      },
      {
        title: 'Produto, apps e IA',
        items: [
          'Migrei o painel administrativo de Next.js para Angular por problemas de performance na navegação entre projetos.',
          'Evoluí funcionalidades em Laravel e APIs NestJS e mantive o app React Native/Expo.',
          'Trabalhei com agentes, MCP e RAG (Supabase Vector/pgvector) para inteligência de tráfego pago.',
          'Construí o TaskFlow, sistema interno de tarefas da equipe dos sites.',
        ],
      },
      {
        title: 'Infraestrutura',
        items: ['Participei das decisões de infraestrutura e deploy (AWS, DigitalOcean, Docker, GitHub Actions).'],
      },
    ],
    tech: ['TypeScript', 'Node.js', 'NestJS', 'Next.js', 'Angular', 'Laravel', 'React Native', 'Supabase', 'Docker', 'GitHub Actions', 'AWS', 'DigitalOcean'],
  },
  {
    role: 'Engenheiro de Software Full Stack (Mid-level)',
    company: 'V4 Company',
    period: 'set/2025 – jun/2026',
    start: '2025-09',
    end: '2026-06',
    summary: 'Atlas, plataforma interna de dados e automação para a operação de tráfego pago, no lugar de dados que ficavam em planilhas.',
    groups: [
      {
        title: 'Atlas',
        items: [
          'Desenvolvi o Atlas com mais um desenvolvedor, ao lado de um gestor de tráfego: dashboard único com Meta Ads, Google Ads, GA4 e Microsoft Clarity para cerca de 30 contas de anúncio, usado por cerca de 15 pessoas.',
          'O back-end evoluiu de Laravel para serviços em Node.js, NestJS e Python.',
        ],
      },
      {
        title: 'Integrações e automação',
        items: [
          'Escrevi APIs de integração com Google Ads, Meta Ads e WhatsApp em Node.js e Python.',
          'Construí o serviço Python (FastAPI, APScheduler, Gemini) que analisava conversas de grupos de WhatsApp e enviava um relatório a cada coordenador.',
          'Criei o alerta de saldo das contas de anúncio por WhatsApp e automações em n8n em que um LLM interpreta mensagens em texto livre.',
        ],
      },
      {
        title: 'Sites e infraestrutura',
        items: [
          'Construí páginas em React e Next.js com formulários e eventos de conversão (GA4 e GTM) integrados aos sistemas de vendas.',
          'Participei das decisões de infraestrutura e deploy (Docker, GitHub Actions, AWS).',
        ],
      },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Laravel', 'Node.js', 'NestJS', 'Python', 'FastAPI', 'MySQL', 'PostgreSQL', 'Redis', 'Docker', 'n8n'],
  },
  {
    role: 'Engenheiro de Software Full Stack',
    company: 'ALPLATECH',
    period: 'nov/2024 – set/2025',
    start: '2024-11',
    end: '2025-09',
    summary: 'Sites, e-commerce e sistemas sob medida para cerca de 15 clientes, entre restaurantes e indústrias.',
    groups: [
      {
        items: [
          'Conduzi cada projeto do levantamento de requisitos ao deploy.',
          'Entreguei sites institucionais, landing pages, lojas e sistemas internos que substituíram processos em papel e planilha.',
          'Integrei Shopify e WordPress quando o cliente precisava.',
          'Cuidei de hospedagem, domínio e manutenção depois da entrega.',
        ],
      },
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'PHP', 'MySQL'],
  },
  {
    role: 'Técnico de TI e Automação',
    company: 'Studio Games Franchising',
    period: 'jan/2024 – ago/2024',
    start: '2024-01',
    end: '2024-08',
    summary: 'Suporte e infraestrutura de TI.',
    groups: [
      {
        items: [
          'Escrevi scripts em Python que atualizavam jogos e aplicativos quando as máquinas ligavam à noite.',
          'Fiz manutenção de computadores, da rede local e do sistema de acesso.',
        ],
      },
    ],
    tech: ['Python', 'Windows', 'Redes'],
  },
  {
    role: 'Engenheiro de Software Full Stack',
    company: 'Autônomo',
    period: 'dez/2022 – jan/2024',
    start: '2022-12',
    end: '2024-01',
    summary: 'Sites e lojas virtuais para pequenos negócios.',
    groups: [
      {
        items: [
          'Desenvolvi sites e lojas virtuais em WordPress e PHP.',
          'Comecei a usar React e Node.js em projetos de clientes.',
          'Atendi direto o dono do negócio, do orçamento à publicação e manutenção.',
        ],
      },
    ],
    tech: ['WordPress', 'PHP', 'React', 'Node.js'],
  },
];

// highlight: as tecnologias principais do grupo, marcadas em laranja.
export type StackGroup = { title: string; primary?: boolean; wide?: boolean; items: string[]; highlight?: string[] };

export const stack: StackGroup[] = [
  {
    title: 'Back-end e APIs',
    primary: true,
    wide: true,
    items: ['Node.js', 'NestJS', 'Express', 'TypeScript', 'Java 21', 'Spring Boot', 'Maven', 'Jenkins Plugin API', 'Python', 'FastAPI', 'Laravel', 'REST', 'WebSocket'],
    highlight: ['Node.js', 'NestJS', 'Express', 'TypeScript'],
  },
  { title: 'Front-end', primary: true, items: ['Next.js', 'React', 'Tailwind CSS', 'Angular', 'React Native/Expo'], highlight: ['Next.js', 'React', 'Tailwind CSS'] },
  { title: 'Dados', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Prisma', 'PostGIS', 'Kafka'] },
  { title: 'Pagamentos e integrações', items: ['Stripe', 'PayPal', 'Woovi', 'Infopago', 'Asaas', 'Webhooks', 'Meta Conversions API', 'Google Ads API', 'GA4'] },
  { title: 'IA aplicada', items: ['OpenAI', 'Anthropic', 'Gemini', 'Claude Agent SDK', 'RAG', 'pgvector', 'MCP'] },
  { title: 'Cloud e DevOps', items: ['Docker', 'Linux', 'GitHub Actions', 'CI/CD', 'AWS', 'DigitalOcean', 'Vercel'] },
  { title: 'Testes', items: ['Vitest', 'Jest', 'Playwright', 'pytest', 'JUnit 5', 'JenkinsRule'] },
];

export type Education = { title: string; org: string; learned?: string[]; detail?: string; date?: string; href?: string; todo?: string };

export const academic: Education[] = [
  {
    title: 'Bacharelado em Ciência da Computação',
    org: 'UniMAX · Centro Universitário Max Planck',
    date: '2025 – 2029 · cursando',
  },
];

export const certificates: Education[] = [
  {
    title: 'Desenvolvimento Web Full Stack (1.230 h)',
    org: 'Trybe',
    date: 'dez/2024',
    href: 'https://www.credential.net/c9afcd88-d1b9-4178-92c9-8986cd9955bb',
    learned: [
      'Fundamentos: Unix e Shell, Git e GitHub, HTML, CSS e JavaScript, testes com Jest',
      'Front-end: TypeScript, React, Redux, Context API e Hooks, testes automatizados',
      'Back-end: Node.js e Express, TypeScript, MySQL com Sequelize, Docker, REST, JWT, arquitetura em camadas, testes unitários e de integração (Mocha, Chai, Sinon), POO, SOLID e deploy',
      'Ciência da Computação em Python e metodologias ágeis',
    ],
  },
  {
    title: 'Java com IA (45 h)',
    org: 'Itaú · DIO',
    learned: [
      'Java e POO: sintaxe, estruturas de controle, classes, herança, polimorfismo, interfaces, lambda, Collections, exceções e debugging',
      'Boas práticas: SOLID, Clean Code e Design Patterns, de GoF ao Spring',
      'Web e Spring: HTTP e APIs, API REST com Spring Boot, Spring Data, Spring Security e Spring Cloud OpenFeign',
      'IA aplicada: fundamentos de LLMs, IA generativa e agentes, e engenharia de prompts',
      'Projeto final: API inteligente com reconhecimento de fala e Spring Boot',
    ],
  },
  {
    title: 'AWS Cloud Practitioner',
    org: 'TIDWIT',
    date: 'abr/2026',
    learned: ['Conceitos de computação em nuvem e dos principais serviços da AWS', 'Complementado por Fundamentos de AWS (LinkedIn Learning)'],
  },
  {
    title: 'Fundamentos de Nuvem',
    org: 'TIDWIT',
    date: 'abr/2026',
    learned: ['Conceitos de computação em nuvem'],
  },
  {
    title: 'Prompt Engineering',
    org: 'Alura',
    learned: ['Técnicas para escrever prompts eficazes com modelos de linguagem'],
  },
];

export type Language = { name: string; level: string; cefr?: string; next?: string; detail?: string; schools?: string[] };

export const languages: Language[] = [
  { name: 'Português', level: 'Nativo' },
  {
    name: 'Inglês',
    level: 'Básico, em transição para o intermediário',
    cefr: 'A2',
    next: 'B1',
    schools: ['BC English Indaiatuba', 'English Pass'],
  },
];

export const certificationsUrl = 'https://www.linkedin.com/in/igor-s-cardoso/details/certifications/';

export type Tag = 'Back-end' | 'Dados' | 'IA' | 'Full stack';
export type Shot = { key: string; alt: string };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  status?: string;
  featured?: boolean;
  summary: string;
  bullets: string[];
  tech: string[];
  tags: Tag[];
  shots: Shot[];
  links: Link[];
  todo?: string;
};

const gh = (repo: string) => `https://github.com/igorcardos0/${repo}`;

export const projects: Project[] = [
  {
    slug: 'harbor-vts',
    name: 'Harbor VTS',
    featured: true,
    summary:
      'Console de monitoramento de tráfego marítimo no estilo VTS: dados AIS entram por ingestão, passam por Kafka, ficam no PostGIS e aparecem num mapa com alertas e replay.',
    bullets: [
      'Pipeline em Kafka com consumidores idempotentes, retry e tópico de dead-letter; um processador sustentou cerca de 2.400 msg/s nos testes de carga.',
      'Alertas de entrada em zona, limite de velocidade e risco de colisão por CPA/TCPA.',
      'PostGIS com índices GiST e BRIN: a consulta da área visível caiu de 23 ms para 0,41 ms com 200 mil posições.',
      'Acesso por papéis (viewer, operator, admin); logs JSON, /health e métricas Prometheus em todos os serviços.',
    ],
    tech: ['Python', 'FastAPI', 'Kafka', 'PostgreSQL', 'PostGIS', 'React', 'TypeScript', 'MapLibre', 'deck.gl', 'Docker'],
    tags: ['Back-end', 'Dados'],
    shots: [
      { key: 'harbor-vts/console', alt: 'Console do Harbor VTS: mapa do Porto de Santos com embarcações simuladas, painel lateral de alertas e lista de navios.' },
      { key: 'harbor-vts/alertas', alt: 'Harbor VTS: alerta de risco de colisão entre duas embarcações, com a linha de CPA desenhada no mapa.' },
    ],
    links: [
      { label: 'Demo', href: 'https://harbor-vts.vercel.app' },
      { label: 'Código', href: gh('harbor-vts') },
    ],
  },
  {
    slug: 'abajur',
    name: 'Abajur',
    status: 'Em andamento',
    featured: true,
    summary:
      'Aplicação desktop que organiza agentes de IA como uma equipe de desenvolvimento, com coordenador e especialistas, e mostra o trabalho ao vivo num escritório em pixel art.',
    bullets: [
      'Equipe de 41 agentes do Claude Code: um TechLead, 10 leads (frontend, backend, QA, infra, design e outros) e 30 especialistas, com permissões por função.',
      'O app acompanha cada agente ao vivo e permite pausar, retomar, enviar mensagem e aprovar permissões; tem replay e métricas da sessão (tempo, tokens, ações).',
      'Cliente de hook nativo em Rust, via named pipe autenticado, que mascara segredos antes de gravar o evento no SQLite.',
      'Metas de projeto: evento visível em menos de 1 s (p95) e ingestão sustentada de mais de 500 eventos/s.',
    ],
    tech: ['Electron', 'Next.js', 'TypeScript', 'Rust', 'Claude Agent SDK', 'SQLite', 'Vitest', 'Playwright'],
    tags: ['IA', 'Full stack'],
    shots: [
      { key: 'abajur/escritorio-ao-vivo', alt: 'Abajur: escritório isométrico em pixel art com o TechLead delegando ao lead de frontend, e a lista de agentes ativos à esquerda.' },
      { key: 'abajur/replay', alt: 'Abajur: replay de uma sessão de agentes, com a linha do tempo e os controles de reprodução.' },
      { key: 'abajur/metricas', alt: 'Abajur: métricas da sessão com tempo, tokens e ações por agente.' },
    ],
    links: [{ label: 'Código', href: gh('abajur') }],
  },
  {
    slug: 'atlas',
    name: 'Atlas',
    featured: true,
    summary:
      'Plataforma interna de dados e automação da V4 Company: campanhas, clientes, contas de anúncio e conversas num só lugar. Usada por cerca de 15 pessoas.',
    bullets: [
      'Desenvolvi a plataforma com mais um desenvolvedor: integra Meta Ads, Google Ads, GA4 e Microsoft Clarity e acompanha cerca de 30 contas de anúncio (gasto, conversões, criativos e saldo).',
      'Dashboard em Next.js e TypeScript; API em Laravel com JWT também em cookie httpOnly; integrações em Node.js e Python.',
      'Serviço Python (FastAPI, APScheduler, Gemini) que lia os grupos de WhatsApp a cada 12 h, analisava as conversas e enviava um relatório a cada coordenador.',
      'Participei das decisões de infraestrutura e deploy (Docker, GitHub Actions, AWS).',
    ],
    tech: ['Next.js', 'TypeScript', 'Laravel', 'Python', 'FastAPI', 'Gemini', 'MySQL', 'Redis', 'Docker'],
    tags: ['Dados', 'IA', 'Full stack'],
    shots: [
      { key: 'atlas/dashboard', alt: 'Atlas: Dashboard Geral com CPA, taxa de conversão, ROAS, conversões, pipeline de vendas, alcance, análise de gargalos e ritmo do orçamento.' },
    ],
    links: [
      { label: 'Case study', href: gh('atlas-case-study') },
      { label: 'Frontend', href: gh('atlas-frontend') },
      { label: 'Backend', href: gh('atlas-backend') },
    ],
    todo: 'confirmar a formulação "desenvolvi a plataforma com mais um desenvolvedor"',
  },
  {
    slug: 'donations-dashboard',
    name: 'Painel SOS',
    summary:
      'Painel de arrecadação para campanhas de ONGs movidas a tráfego pago: doações por Pix confirmadas por webhook, conversão e origem de cada doação. Feito em Angular, substituiu a versão anterior em Next.js.',
    bullets: [
      'Visão geral com comparação de período, feed de doações ao vivo e em que ponto os Pix pararam.',
      'Lista de doações com visões salvas, filtros agrupados, edição inline, ações em massa e exportação CSV.',
      'Escopo por projeto, menu por permissão e paleta de comandos (Ctrl+K) com busca de doadores.',
      'Backend simulado com MSW (latência, erros, expiração de sessão) para rodar sem servidor; regras com Vitest e fluxos com Playwright.',
    ],
    tech: ['Angular', 'TypeScript', 'Tailwind CSS', 'TanStack Table', 'ECharts', 'MSW', 'Vitest', 'Playwright'],
    tags: ['Full stack', 'Dados'],
    shots: [
      { key: 'donations-dashboard/visao-geral', alt: 'Painel SOS: visão geral do dia com checkouts iniciados, doações pagas, arrecadado, conversão e feed de doações ao vivo, com dados simulados.' },
      { key: 'donations-dashboard/analise', alt: 'Painel SOS: análise de conversão por navegador e sistema, com estimativa de doações recuperáveis, com dados simulados.' },
    ],
    links: [{ label: 'Código', href: gh('donations-dashboard') }],
  },
  {
    slug: 'faro',
    name: 'Faro',
    summary:
      'Sistema de gestão de uma agência pequena: leads, CRM, propostas, projetos, financeiro com divisão de ganhos entre sócios e cofre de senhas.',
    bullets: [
      'Busca de leads no Google Maps e no OpenStreetMap, com contatos achados no site da empresa, pontuação de oportunidade e detecção de duplicados.',
      'Divisão de ganhos por venda (bruto, impostos, custos, cofre, comissão, lucro) e folha, em regras compartilhadas entre o front e a API.',
      'Permissões por módulo checadas no servidor em cada comando; sessão em cookie httpOnly, argon2id, CSRF e cofre com AES-256-GCM.',
      'Cobrança via Asaas e uma ferramenta desktop de coleta de leads que exporta CSV para o CRM.',
    ],
    tech: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'Vitest', 'Jest'],
    tags: ['Back-end', 'Full stack'],
    shots: [
      { key: 'faro/crm', alt: 'Faro: CRM em kanban com negócios nas etapas Novo, Contatado, Diagnóstico e Proposta enviada, com empresas fictícias.' },
      { key: 'faro/financeiro', alt: 'Faro: tela de financeiro com cobranças a receber e pagas no mês, com dados simulados.' },
    ],
    links: [
      { label: 'Código', href: gh('faro') },
      { label: 'Coletor de leads', href: gh('faro-lead-collector') },
    ],
  },
  {
    slug: 'taskflow',
    name: 'TaskFlow',
    summary:
      'Gestão de tarefas em PWA, com controle de tempo por status, feita para a equipe dos sites de arrecadação de uma ONG.',
    bullets: [
      'Kanban, lista e visão por desenvolvedor, com filtros por prioridade, categoria, projeto e prazo; dashboard e histórico de alterações.',
      'Tempo por status: estimativa definida pelo admin, contagem automática em A fazer e Concluído, cronômetro em Em andamento e Em revisão.',
      'Backend-for-frontend: o navegador só fala com o Next.js, que repassa o JWT guardado em cookie httpOnly à API NestJS.',
      'Modo demo sem backend, com estado num cookie comprimido isolado por navegador; PWA instalável com push.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Prisma', 'MySQL', 'JWT'],
    tags: ['Back-end', 'Full stack'],
    shots: [
      { key: 'taskflow/tasks', alt: 'TaskFlow: kanban com tarefas em A fazer, Em andamento, Em revisão e Concluído, cronômetros e prazos, com dados de demonstração.' },
      { key: 'taskflow/dashboard', alt: 'TaskFlow: dashboard com contagem de tarefas por status, entregas por semana e carga por desenvolvedor, com dados de demonstração.' },
    ],
    links: [{ label: 'Código', href: gh('taskflow-pwa') }],
  },
  {
    slug: 'bitenglish',
    name: 'BitEnglish',
    summary: 'PWA mobile-first e gratuito para aprender vocabulário de inglês com minijogos em pixel art.',
    bullets: [
      'Minijogos e níveis gerados de um pacote de conteúdo em JSON, validado por schema.',
      'Contas, turmas, chat e área admin com as regras no banco (RLS do Supabase), testadas com pgTAP.',
      'PWA com suporte offline; design tokens no formato DTCG com checagem de contraste WCAG.',
      'CI com gitleaks, Semgrep, OSV-Scanner e E2E em Chromium e WebKit móveis.',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright', 'GitHub Actions'],
    tags: ['Full stack'],
    shots: [
      { key: 'bitenglish/telas', alt: 'BitEnglish: quatro telas do app no celular — início com meta do dia, jogo da memória, ranking de turmas e gestão de turmas.' },
      { key: 'bitenglish/mascote', alt: 'BitEnglish: o mascote Bit, um corvo em pixel art, em várias expressões.' },
    ],
    links: [{ label: 'Código', href: gh('bitenglish') }],
  },
];

export const tags: Tag[] = ['Back-end', 'Dados', 'IA', 'Full stack'];

export const jenkins = {
  title: 'Open source — Jenkins',
  subtitle: 'Contribuidor e maintainer ativo nos plugins Artifact Deployer e Chuck Norris, em expansão para outros plugins do ecossistema.',
  line: 'Atuo em issues, pull requests e code reviews.',
  plugins: [
    { name: 'Artifact Deployer', href: 'https://github.com/jenkinsci/artifactdeployer-plugin' },
    { name: 'Chuck Norris', href: 'https://github.com/jenkinsci/chucknorris-plugin' },
  ],
  javaTech: ['Java 21', 'Maven', 'Jenkins Plugin API (HPI, parent POM, BOM)'],
  tech: [
    'FilePath / VirtualChannel e execução em agente remoto',
    'RunListener / Publisher / Builder',
    'XStream',
    'JUnit 5',
    'JenkinsRule / @WithJenkins',
    'Jenkins Test Harness',
    'Spotless',
    'mvn clean verify',
    'ci.jenkins.io',
    'Release Drafter',
    'Git/GitHub (fork, rebase, code review)',
    'GitHub CLI e API',
  ],
};
