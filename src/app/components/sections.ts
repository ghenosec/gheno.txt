import type { IconName } from "./Icon";

// Arquivos do "sistema": cada seção é aberta pela URL (#id).
export const sections = [
  { id: "home", label: "Início", file: "readme.txt", icon: "home", description: "Apresentação e visão geral" },
  { id: "about", label: "Sobre", file: "sobre.txt", icon: "user", description: "Quem sou, como trabalho e tecnologias" },
  { id: "experience", label: "Experiência", file: "experiencia.log", icon: "briefcase", description: "Trajetória profissional" },
  { id: "projects", label: "Projetos", file: "projetos/", icon: "folder", description: "Produtos e aplicações que construí" },
  { id: "highlights", label: "Destaques", file: "destaques.img", icon: "star", description: "Conquistas e validações da Folhastech" },
] as const satisfies readonly { id: string; label: string; file: string; icon: IconName; description: string }[];

export type SectionId = (typeof sections)[number]["id"];
