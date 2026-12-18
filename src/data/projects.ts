export type Project = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  problem?: string;
  role?: string;
  features?: string[];
  stack: string[];
  /** Captura de tela em /public/projects (1280x800). */
  image?: string;
  repo?: string;
  live?: string;
  extraLinks?: { label: string; href: string }[];
  status?: string;
  /** Observação exibida no lugar do link de código (ex.: repositório privado). */
  note?: string;
  tier: "featured" | "other" | "archive";
};

export const projects: Project[] = [
  {
    slug: "velora",
    name: "Velora",
    type: "Produto SaaS · atendimento e campanhas",
    summary:
      "Plataforma SaaS voltada à gestão e centralização de operações, com interface moderna, recursos de administração e foco em produtividade e organização dos processos.",
    problem:
      "Equipes que atendem clientes por mensagens perdem conversas e contexto quando o atendimento fica espalhado. Segundo a página pública do produto, o Velora reúne filas, campanhas, chatbot, copiloto de IA e relatórios sobre a API oficial do WhatsApp Business.",
    role: "Participação no desenvolvimento e na evolução do produto, em colaboração com a equipe do projeto.",
    stack: [],
    image: "/projects/velora.jpg",
    live: "https://velora.izcode.com.br/",
    status: "Em evolução",
    note: "Repositório privado",
    tier: "featured",
  },
  {
    slug: "indika1",
    name: "Indika1",
    type: "Plataforma digital em produção",
    summary:
      "Desenvolvimento e evolução de uma plataforma digital real, com jornadas para candidatos, empresas e prestadores de serviço.",
    problem:
      "Manter uma plataforma em produção evoluindo com segurança: novas funcionalidades entram sem quebrar o que já está em uso pelas pessoas.",
    role: "Atuação como desenvolvedor (PJ, remoto) desde setembro de 2026: funcionalidades, manutenção, integrações e banco de dados.",
    features: [
      "Funcionalidades novas e correções em fluxos usados em produção.",
      "Autenticação, sessões e recuperação de acesso.",
      "Migrations e regras de negócio em PostgreSQL (Supabase).",
      "Integrações com serviços externos e APIs.",
      "Reforço de segurança em rotas internas e processos agendados.",
      "Suporte a novo idioma na interface.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "TailwindCSS"],
    status: "Em produção",
    note: "Repositório privado",
    tier: "featured",
  },
  {
    slug: "cvperfeito",
    name: "cvPERFEITO",
    type: "SaaS com IA para currículos",
    summary:
      "Plataforma que analisa e otimiza currículos com cinco IAs especializadas em paralelo: score ATS, reescrita profissional, visão de recrutador, compatibilidade com vagas e carta de apresentação.",
    problem:
      "Currículos bons são descartados por filtros automáticos (ATS) por problemas de formato e palavras-chave. O cvPERFEITO aponta esses problemas e entrega uma versão otimizada.",
    role: "Projeto autoral: produto, arquitetura, frontend, backend, pagamentos e deploy.",
    features: [
      "Upload de PDF e DOCX com extração automática de texto.",
      "Cinco análises de IA disparadas em paralelo, reduzindo o tempo de resposta.",
      "Geração de currículo otimizado em PDF e DOCX editável.",
      "Carta de apresentação gerada por IA e histórico de versões.",
      "Planos pay-per-use com pagamento via PIX e webhook de confirmação.",
      "Feature gating por plano a partir de uma única configuração compartilhada.",
    ],
    stack: ["Angular", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "OpenAI API", "JWT", "TailwindCSS", "Render", "Vercel"],
    image: "/projects/cvperfeito-landing.jpg",
    repo: "https://github.com/ghenosec/cvPERFEITO",
    live: "https://cv-perfeito.vercel.app/",
    extraLinks: [
      { label: "Landing page", href: "https://cvperfeito-page.vercel.app/" },
      { label: "Código da landing", href: "https://github.com/ghenosec/cvperfeito-landing" },
    ],
    status: "Em desenvolvimento",
    tier: "featured",
  },
  {
    slug: "gestortrip",
    name: "GestorTrip",
    type: "Aplicação desktop offline-first",
    summary:
      "Sistema desktop de gerenciamento de viagens criado a partir da demanda de uma agência que queria sair das planilhas. Funciona offline após a ativação, com banco de dados local.",
    problem:
      "A agência controlava clientes, viagens e pagamentos no Excel. O GestorTrip centraliza essas informações em um aplicativo simples, que funciona mesmo sem internet.",
    role: "Projeto autoral sob demanda de cliente: requisitos, desenvolvimento, empacotamento, licenciamento e landing page.",
    features: [
      "Cadastro de clientes e viagens, com controle financeiro de pagamentos.",
      "Dashboards e gráficos para visualização dos dados.",
      "Exportação para Excel (.xlsx).",
      "Banco SQLite local: funciona 100% offline após a ativação.",
      "Ativação de licenças via Cloudflare Workers e D1.",
      "Atualizações automáticas quando há conexão.",
    ],
    stack: ["Electron", "Next.js", "React", "TypeScript", "SQLite", "TailwindCSS", "Radix UI", "Zod", "Recharts", "Cloudflare"],
    image: "/projects/gestortrip.jpg",
    repo: "https://github.com/ghenosec/gestortrip",
    live: "https://gestortrip.app/",
    extraLinks: [{ label: "Código da landing", href: "https://github.com/ghenosec/gestortrip-landing" }],
    status: "Distribuído com licença",
    tier: "featured",
  },
  {
    slug: "melembraai",
    name: "MeLembraAI",
    type: "PWA com IA de voz",
    summary:
      "Segure o botão, fale naturalmente e a IA cria o lembrete. Entende datas relativas como “amanhã” ou “sexta” e notifica por push.",
    role: "Projeto autoral full stack.",
    features: [
      "Transcrição de voz com Groq Whisper e interpretação com Llama 3.3.",
      "Detecção de silêncio para descartar áudios sem fala.",
      "Autenticação com Google e e-mail, com recuperação de senha.",
      "Notificações push (Web Push + VAPID) e PWA instalável.",
      "Plano gratuito e Pro com pagamento via PIX.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Auth.js", "Groq", "Web Push", "TailwindCSS", "Netlify"],
    image: "/projects/melembraai.jpg",
    repo: "https://github.com/ghenosec/melembraai",
    live: "https://melembraai.netlify.app/",
    status: "Online",
    tier: "other",
  },
  {
    slug: "todo-pwa",
    name: "Todo PWA",
    type: "PWA para web e celular",
    summary:
      "Lista de tarefas simples criada para minha mãe organizar o dia — e uma forma de aprender Progressive Web Apps na prática.",
    stack: ["Next.js", "React", "TypeScript", "LocalStorage", "PWA", "TailwindCSS"],
    image: "/projects/todo-pwa.jpg",
    repo: "https://github.com/ghenosec/todo-pwa",
    live: "https://todo-pwa-nu.vercel.app",
    tier: "other",
  },
  {
    slug: "scuba-cat",
    name: "Scuba Cat",
    type: "Visão computacional",
    summary:
      "Aplicação em Python que detecta um gesto específico com as mãos e o rosto e exibe um GIF na tela em tempo real.",
    stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pillow"],
    repo: "https://github.com/ghenosec/scuba_cat",
    tier: "other",
  },
  {
    slug: "cogumelo",
    name: "Cogumelo Filmes",
    type: "Landing page",
    summary:
      "Landing page para uma produtora audiovisual especializada em filmes publicitários, produções independentes e pós-produção.",
    stack: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    image: "/projects/cogumelo.jpg",
    repo: "https://github.com/ghenosec/cogumelo-filmes",
    live: "https://cogumelo-filmes.vercel.app",
    tier: "other",
  },
  {
    slug: "gheno-txt",
    name: "Gheno.txt",
    type: "Portfólio pessoal",
    summary: "Este portfólio: um sistema operacional pessoal que inicializa e abre arquivos de texto sobre mim.",
    stack: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    repo: "https://github.com/ghenosec/gheno.txt",
    live: "https://ghenotxt.vercel.app/",
    tier: "other",
  },
  {
    slug: "go-opportunities",
    name: "Go Opportunities",
    type: "API REST em Go",
    summary: "API de vagas de emprego com Gin, GORM, SQLite e documentação Swagger.",
    stack: ["Go", "Gin", "SQLite", "Swagger", "Docker"],
    repo: "https://github.com/ghenosec/gopportunities",
    tier: "archive",
  },
  {
    slug: "ghenotweaks",
    name: "GhenoTweaks",
    type: "Ferramenta para Windows",
    summary: "Ferramenta para otimizar desempenho e eficiência do Windows. Possui uma versão para Linux.",
    stack: ["Python"],
    repo: "https://github.com/ghenosec/ghenotweaks",
    extraLinks: [{ label: "Versão Linux", href: "https://github.com/ghenosec/ghenotweaks-ubuntu" }],
    tier: "archive",
  },
  {
    slug: "izcode",
    name: "IZcode",
    type: "Landing page",
    summary: "Landing page da software house IZcode.",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
    repo: "https://github.com/ghenosec/siteizcode",
    tier: "archive",
  },
  {
    slug: "toca-secreta",
    name: "Toca Secreta",
    type: "Checkout de vendas",
    summary: "Página de checkout para uma loja de infoprodutos.",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
    repo: "https://github.com/ghenosec/toca-secreta",
    tier: "archive",
  },
  {
    slug: "gym-strong",
    name: "GYM Strong",
    type: "Landing page de estudo",
    summary: "Landing page de uma academia fictícia, feita para praticar desenvolvimento web.",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
    repo: "https://github.com/ghenosec/gym-page",
    tier: "archive",
  },
];
