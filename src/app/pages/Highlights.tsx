"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "../components/Modal";
import { PageHeader } from "../components/ui";
import { highlights, type Highlight } from "@/data/highlights";

const Highlights = () => {
  const [selected, setSelected] = useState<Highlight | null>(null);

  return (
    <div>
      <PageHeader
        command="open destaques.img"
        title="Destaques"
        description="Registros da trajetória da Folhastech: programas de inovação, hackathon e validações da solução em ambiente real."
      />

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {highlights.map((h) => (
          <li key={h.title}>
            <figure className="group h-full overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent/50">
              <button
                type="button"
                onClick={() => setSelected(h)}
                className="block w-full overflow-hidden bg-raised"
                aria-label={`Ampliar: ${h.title}`}
              >
                <Image
                  src={h.image}
                  alt={h.imageAlt}
                  width={h.width}
                  height={h.height}
                  sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-accent">{h.context}</p>
                <p className="mt-1.5 font-semibold">{h.title}</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">{h.description}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? ""} subtitle={selected?.context}>
        {selected && (
          <figure>
            <Image
              src={selected.image}
              alt={selected.imageAlt}
              width={selected.width}
              height={selected.height}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="max-h-[65dvh] w-full bg-black object-contain"
            />
            <figcaption className="p-5 font-sans text-sm leading-relaxed text-fg/85">{selected.description}</figcaption>
          </figure>
        )}
      </Modal>
    </div>
  );
};

export default Highlights;
