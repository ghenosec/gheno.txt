import React, { useEffect, useState } from "react";

type Highlight = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

const highlights: Highlight[] = [
  {
    title: "Folhastech no Rocket Agro",
    description:
      "2º lugar na órbita Agro e Negócio, com participação da startup em um programa de inovação voltado ao agronegócio, conectando tecnologia, validação de mercado e desenvolvimento de produto.",
    image: "/highlights/rocket.png",
    imageAlt: "Matéria sobre a Folhastech no Rocket Agro",
  },
  {
    title: "Validação na Fazenda Escola",
    description:
      "Visita e validação em ambiente real de hidroponia, acompanhando a operação de perto para entender necessidades do campo e evoluir a solução com base em uso prático.",
    image: "/highlights/fazendaescola.png",
    imageAlt: "Equipe da Folhastech na Fazenda Escola",
  },
  {
    title: "Hackathon Show Rural Coopavel",
    description:
      "Conquista em hackathon voltado ao agro, desenvolvendo uma solução em equipe, apresentando o projeto para avaliadores e sendo reconhecido pela proposta criada.",
    image: "/highlights/hackhathon.png",
    imageAlt: "Equipe premiada no Hackathon Show Rural Coopavel",
  },
  {
    title: "Visita à Itaipu Parquetec",
    description:
      "Contato com um ecossistema de inovação e tecnologia, fortalecendo conexões, repertório técnico e visão de produto para soluções aplicadas ao agronegócio.",
    image: "/highlights/itaipu.png",
    imageAlt: "Equipe em visita à Itaipu Parquetec",
  },
  {
    title: "Ambiente de testes em hidroponia",
    description:
      "Estrutura usada para testes, observação e validação da solução em hidroponia, apoiando decisões de produto e melhorias para monitoramento inteligente.",
    image: "/highlights/summit.png",
    imageAlt: "Ambiente de hidroponia usado para testes",
  },
];

const HighlightsPage: React.FC = () => {
  const [isFadingIn, setIsFadingIn] = useState(false);

  useEffect(() => {
    setIsFadingIn(true);
  }, []);

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Destaques</h1>

      <div
        className={`grid grid-cols-1 gap-6 lg:grid-cols-2 transition-opacity duration-1000 ${
          isFadingIn ? "opacity-100" : "opacity-0"
        }`}
      >
        {highlights.map((highlight) => (
          <article
            key={highlight.title}
            className="flex flex-col overflow-hidden rounded-lg border bg-white shadow-md"
          >
            <div className="h-64 w-full overflow-hidden bg-gray-200">
              <img
                src={highlight.image}
                alt={highlight.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="text-2xl font-bold">{highlight.title}</h2>
              <p className="leading-relaxed text-gray-700">
                {highlight.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default HighlightsPage;
