export type Experience = {
  company: string;
  /** Cargo formal. Omitido quando não há cargo confirmado. */
  role?: string;
  start: string; // AAAA-MM
  end?: string; // ausente = atual
  type: string;
  location: string;
  companyDescription: string;
  highlights: string[];
  stack: string[];
};

// Mais recente primeiro.
export const experiences: Experience[] = [
  {
    company: "Indika1",
    role: "Desenvolvedor Full Stack",
    start: "2026-09",
    type: "Pessoa Jurídica (PJ)",
    location: "Remoto",
    companyDescription:
      "Atuação no desenvolvimento e evolução de uma plataforma digital em produção, com implementação de funcionalidades, manutenção de sistemas e integração de serviços.",
    highlights: [
      "Implementação de funcionalidades e manutenção da plataforma em produção.",
      "Integração de serviços e APIs.",
      "Autenticação e gerenciamento de sessões, incluindo fluxos de login e recuperação de acesso.",
      "Modelagem e migrations em PostgreSQL (Supabase) e regras de negócio no banco.",
      "Reforço de segurança em rotas internas e processos agendados.",
      "Validação de fluxos e testes antes das entregas.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "TailwindCSS"],
  },
  {
    company: "Folhastech",
    role: "Cofundador e Desenvolvedor de Software",
    start: "2022-10",
    end: "2026-06",
    type: "Startup própria · sob demanda",
    location: "Cascavel/PR · Remoto",
    companyDescription:
      "Startup de agtech fundada em 2022 com o objetivo de desenvolver soluções de software e hardware para o agronegócio, ajudando produtores a aumentar a produtividade e reduzir custos.",
    highlights: [
      "Cofundação da startup em 2022.",
      "Participação na construção da plataforma Hidros, de monitoramento inteligente para hidroponia.",
      "Desenvolvimento de interfaces e funcionalidades com React, Next.js, Angular e TypeScript.",
      "Validação do produto em ambiente real, incluindo testes na Fazenda Escola.",
      "Levantamento de requisitos e contato direto com usuários para evoluir a solução.",
      "Participação em programas de inovação, hackathons e iniciativas de empreendedorismo.",
    ],
    stack: ["React", "Next.js", "Angular", "TypeScript", "Node.js", "TailwindCSS", "Figma", "Postman", "Docker", "Git"],
  },
  {
    company: "Unimble",
    role: "Estagiário em Suporte Técnico e Produto",
    start: "2023-05",
    end: "2023-11",
    type: "Estágio",
    location: "Cascavel/PR · Híbrido",
    companyDescription:
      "Empresa de gestão estratégica que ajuda organizações a otimizar processos e aumentar a produtividade com metodologias como OKRs, planejamento e melhoria contínua.",
    highlights: [
      "Configuração de ambientes, fluxos e estruturas de dados em Coda.io para clientes.",
      "Implantação de sistemas e suporte técnico.",
      "Atendimento a usuários e resolução de problemas.",
      "Documentação e materiais de onboarding.",
      "Levantamento de requisitos e proposição de melhorias de processo a partir do feedback dos usuários.",
    ],
    stack: ["Coda.io", "JavaScript", "HTML", "CSS"],
  },
];

const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatPeriod(start: string, end?: string, now = new Date()) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = (ey - sy) * 12 + (em - sm) + 1; // inclui o mês inicial
  const years = Math.floor(total / 12);
  const rest = total % 12;
  const duration = [years && `${years} ${years > 1 ? "anos" : "ano"}`, rest && `${rest} ${rest > 1 ? "meses" : "mês"}`]
    .filter(Boolean)
    .join(" e ");
  const label = (y: number, m: number) => `${months[m - 1]} ${y}`;
  return { range: `${label(sy, sm)} — ${end ? label(ey, em) : "atual"}`, duration };
}
