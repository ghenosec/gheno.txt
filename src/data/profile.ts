export const profile = {
  name: "Lucas Carmona Gheno",
  shortName: "Lucas Gheno",
  role: "Engenheiro de Software · Full Stack",
  location: "Paraná, Brasil",
  site: "https://ghenotxt.vercel.app",
  photo: "/me.png",
  links: {
    github: "https://github.com/ghenosec",
    linkedin: "https://www.linkedin.com/in/lucascarmonagheno/",
    email: "lcghenocontato@gmail.com",
    resumePreview: "https://drive.google.com/file/d/1sHdhInKve-vW6ygSaF17kI-EQVCsXE6V/preview",
    resume: "https://drive.google.com/file/d/1sHdhInKve-vW6ygSaF17kI-EQVCsXE6V/view",
  },
  summary:
    "Desenvolvo aplicações web, sistemas SaaS e produtos digitais de ponta a ponta — do levantamento de requisitos ao deploy e à manutenção em produção.",
  about: [
    "Sou Engenheiro de Software formado pelo Centro Universitário FAG, com foco em desenvolvimento Full Stack. Trabalho principalmente com TypeScript, React, Next.js e Node.js, usando PostgreSQL e Supabase na camada de dados.",
    "Fui cofundador e desenvolvedor da Folhastech, startup de agtech onde participei da construção da plataforma Hidros, de validações em campo e do contato direto com produtores. Hoje atuo no desenvolvimento de uma plataforma digital em produção, cuidando de funcionalidades, integrações, autenticação e banco de dados.",
    "Em projetos próprios, construo produtos completos: SaaS com inteligência artificial, pagamentos via PIX e autenticação, além de uma aplicação desktop offline entregue para uma agência de viagens. Gosto de entender o problema antes de escrever código e de manter o que está no ar funcionando bem.",
  ],
};

/** Etapas do ciclo de desenvolvimento em que atuo. */
export const workflow = [
  { title: "Requisitos", detail: "Conversas com usuários, levantamento e priorização." },
  { title: "Arquitetura", detail: "Modelagem, estrutura de módulos e decisões técnicas." },
  { title: "Frontend", detail: "Interfaces em React, Next.js e Angular." },
  { title: "Backend", detail: "Regras de negócio em Node.js, NestJS e rotas do Next." },
  { title: "APIs e integrações", detail: "REST, webhooks, pagamentos e serviços de IA." },
  { title: "Banco de dados", detail: "PostgreSQL, Supabase, Prisma e SQLite; migrations." },
  { title: "Autenticação e segurança", detail: "Sessões, OAuth, JWT e proteção de rotas." },
  { title: "Testes", detail: "Validação de fluxos, regressões e testes em campo." },
  { title: "Infraestrutura", detail: "Vercel, Netlify, Render, Cloudflare e Docker." },
  { title: "Deploy e manutenção", detail: "Releases, monitoramento e evolução contínua." },
];

/** 3 = uso diário · 2 = experiência em projetos · 1 = conhecimento prático */
export type Level = 1 | 2 | 3;

export const levelLabels: Record<Level, string> = {
  3: "Uso diário",
  2: "Experiência em projetos",
  1: "Conhecimento prático",
};

export const skills: { category: string; items: [string, Level][] }[] = [
  {
    category: "Linguagens",
    items: [["TypeScript", 3], ["JavaScript", 3], ["SQL", 2], ["Python", 2], ["Java", 1], ["Go", 1]],
  },
  {
    category: "Frontend",
    items: [["React", 3], ["Next.js", 3], ["TailwindCSS", 3], ["Angular", 2], ["PWA", 2], ["Electron", 2]],
  },
  {
    category: "Backend",
    items: [["Node.js", 3], ["APIs REST", 3], ["NestJS", 2], ["Auth.js / JWT", 2], ["Gin (Go)", 1]],
  },
  {
    category: "Banco de dados",
    items: [["PostgreSQL", 3], ["Supabase", 3], ["Prisma", 2], ["SQLite", 2], ["MongoDB", 1]],
  },
  {
    category: "Infraestrutura e DevOps",
    items: [["Git e GitHub", 3], ["Vercel", 3], ["Netlify", 2], ["Linux", 2], ["Render", 1], ["Cloudflare Workers", 1], ["Docker", 1]],
  },
  {
    category: "IA e integrações",
    items: [["OpenAI API", 2], ["Groq (Whisper, Llama)", 2], ["Pagamentos PIX", 2], ["Web Push", 1], ["OpenCV / MediaPipe", 1]],
  },
  {
    category: "Ferramentas",
    items: [["Zod", 2], ["React Hook Form", 2], ["Figma", 2], ["Postman", 2], ["Coda.io", 2]],
  },
];

export type Certificate = { title: string; area: string; date: string; issuer: string; link: string };

export const certificates: Certificate[] = [
  {
    title: "Engenheiro de Software",
    area: "Graduação em Engenharia de Software",
    date: "Dezembro 2025",
    issuer: "Centro Universitário FAG",
    link: "https://drive.google.com/file/d/1KbCA6gvbh0xEAw2W4glnfMmR34_NbiYO/view",
  },
  {
    title: "Analista de Sistemas",
    area: "Análise e modelagem de sistemas de software",
    date: "Fevereiro 2025",
    issuer: "Centro Universitário FAG",
    link: "https://drive.google.com/file/d/1v0V-00f2YMW7q2pggRAkfOkzHt-J3Gyk/view",
  },
  {
    title: "Analista de Requisitos",
    area: "Levantamento e documentação de requisitos",
    date: "Fevereiro 2024",
    issuer: "Centro Universitário FAG",
    link: "https://drive.google.com/file/d/1v0V-00f2YMW7q2pggRAkfOkzHt-J3Gyk/view",
  },
  {
    title: "Desenvolvedor de Software",
    area: "Desenvolvimento de software",
    date: "Fevereiro 2024",
    issuer: "Centro Universitário FAG",
    link: "https://drive.google.com/file/d/1hTc6-1uozZ5xfTJWoWWwW4HvsOWzaRJ_/view",
  },
];

export const drivePreview = (link: string) => link.replace(/\/view.*$/, "/preview");
