export type Highlight = {
  title: string;
  context: string;
  description: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
};

export const highlights: Highlight[] = [
  {
    title: "Folhastech no Rocket Agro",
    context: "Programa de inovação",
    description:
      "2º lugar na órbita Agro e Negócio, com participação da startup em um programa de inovação voltado ao agronegócio, conectando tecnologia, validação de mercado e desenvolvimento de produto.",
    image: "/highlights/rocket.png",
    imageAlt: "Matéria sobre a Folhastech no Rocket Agro",
    width: 843,
    height: 836,
  },
  {
    title: "Hackathon Show Rural Coopavel",
    context: "Hackathon",
    description:
      "Conquista em hackathon voltado ao agro, desenvolvendo uma solução em equipe, apresentando o projeto para avaliadores e sendo reconhecido pela proposta criada.",
    image: "/highlights/hackhathon.png",
    imageAlt: "Equipe premiada no Hackathon Show Rural Coopavel",
    width: 1280,
    height: 720,
  },
  {
    title: "Validação na Fazenda Escola",
    context: "Validação em campo",
    description:
      "Visita e validação em ambiente real de hidroponia, acompanhando a operação de perto para entender as necessidades do campo e evoluir a solução com base no uso prático.",
    image: "/highlights/fazendaescola.png",
    imageAlt: "Equipe da Folhastech na Fazenda Escola",
    width: 760,
    height: 554,
  },
  {
    title: "Visita à Itaipu Parquetec",
    context: "Ecossistema de inovação",
    description:
      "Contato com um ecossistema de inovação e tecnologia, fortalecendo conexões, repertório técnico e visão de produto para soluções aplicadas ao agronegócio.",
    image: "/highlights/itaipu.png",
    imageAlt: "Equipe em visita à Itaipu Parquetec",
    width: 863,
    height: 655,
  },
  {
    title: "Ambiente de testes em hidroponia",
    context: "Plataforma Hidros",
    description:
      "Estrutura usada para testes, observação e validação da solução em hidroponia, apoiando decisões de produto e melhorias para o monitoramento inteligente.",
    image: "/highlights/summit.png",
    imageAlt: "Ambiente de hidroponia usado para testes",
    width: 483,
    height: 696,
  },
];
