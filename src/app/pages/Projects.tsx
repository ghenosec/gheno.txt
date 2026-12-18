"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "../components/Modal";
import Icon from "../components/Icon";
import { Chip, ExternalLink, PageHeader, SectionTitle } from "../components/ui";
import { projects, type Project } from "@/data/projects";

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

function Status({ project }: { project: Project }) {
  if (!project.status) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-line px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {project.status}
    </span>
  );
}

/** Capa do projeto dentro de uma "janela de navegador" — ou um terminal, quando não há imagem pública. */
function Preview({ project }: { project: Project }) {
  return (
    <div className="overflow-hidden border-b border-line bg-raised">
      <div className="flex items-center gap-2 border-b border-line px-3 py-1.5 text-[10px] text-muted">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
        </span>
        <span className="truncate">{project.live ? host(project.live) : `~/projetos/${project.slug}`}</span>
      </div>
      {project.image ? (
        <Image
          src={project.image}
          alt={`Captura de tela de ${project.name}`}
          width={1280}
          height={800}
          sizes="(min-width: 1024px) 480px, 100vw"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex aspect-[16/10] flex-col justify-center gap-1.5 bg-[#0b0d0b] p-6 font-mono text-xs text-neutral-400">
          <p>
            <span className="text-retroGreen">$</span> cat {project.slug}/stack
          </p>
          {project.stack.slice(0, 5).map((t) => (
            <p key={t} className="pl-3">
              <span className="text-neutral-600">›</span> {t}
            </p>
          ))}
          {project.note && (
            <p className="mt-2 flex items-center gap-2 text-neutral-500">
              <Icon name="lock" className="h-3.5 w-3.5" /> {project.note.toLowerCase()}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.tier === "featured");
  const others = projects.filter((p) => p.tier === "other");
  const archive = projects.filter((p) => p.tier === "archive");

  return (
    <div>
      <PageHeader
        command="ls ~/projetos"
        title="Projetos"
        description="Produtos que construí ou ajudo a construir, do SaaS com IA à aplicação desktop offline. Clique em um projeto para ver detalhes."
      />

      <section aria-labelledby="featured-title">
        <SectionTitle>
          <span id="featured-title">Em destaque</span>
        </SectionTitle>
        <ul className="grid gap-5 lg:grid-cols-2">
          {featured.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() => setSelected(p)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-line bg-surface text-left transition-colors hover:border-accent/50"
              >
                <Preview project={p} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold group-hover:text-accent">{p.name}</h3>
                    <Status project={p} />
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{p.type}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-fg/80">{p.summary}</p>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-xs text-accent">
                    Ver detalhes <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="others-title">
        <SectionTitle>
          <span id="others-title">Outros projetos</span>
        </SectionTitle>
        <ProjectList items={others} onOpen={setSelected} />
      </section>

      <details className="group mt-8">
        <summary className="cursor-pointer list-none text-sm text-muted transition-colors hover:text-fg">
          <span className="text-accent">$</span> ls ~/projetos/arquivo{" "}
          <span className="text-xs">({archive.length} projetos de estudo e landing pages)</span>
          <span className="ml-1 inline-block transition-transform group-open:rotate-90">›</span>
        </summary>
        <div className="mt-4">
          <ProjectList items={archive} onOpen={setSelected} />
        </div>
      </details>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} subtitle={selected?.type}>
        {selected && <ProjectDetails project={selected} />}
      </Modal>
    </div>
  );
};

function ProjectList({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line">
      {items.map((p) => (
        <li key={p.slug}>
          <button
            type="button"
            onClick={() => onOpen(p)}
            className="group grid w-full gap-1 px-4 py-3.5 text-left transition-colors hover:bg-raised sm:grid-cols-[11rem_1fr_auto] sm:items-center sm:gap-4"
          >
            <span className="font-medium group-hover:text-accent">{p.name}</span>
            <span className="font-sans text-sm text-muted">{p.summary}</span>
            <span className="hidden text-xs text-muted sm:block">{p.stack.slice(0, 2).join(" · ")}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function ProjectDetails({ project: p }: { project: Project }) {
  return (
    <div>
      {p.image && (
        <Image
          src={p.image}
          alt={`Captura de tela de ${p.name}`}
          width={1280}
          height={800}
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="aspect-[16/9] w-full border-b border-line object-cover object-top"
        />
      )}
      <div className="grid gap-8 p-5 sm:p-6 md:grid-cols-[1fr_15rem]">
        <div className="space-y-6 font-sans text-[15px] leading-relaxed text-fg/85">
          <p>{p.summary}</p>
          {p.problem && (
            <div>
              <h3 className="mb-1.5 font-mono text-xs uppercase tracking-[0.16em] text-muted">Problema</h3>
              <p>{p.problem}</p>
            </div>
          )}
          {p.role && (
            <div>
              <h3 className="mb-1.5 font-mono text-xs uppercase tracking-[0.16em] text-muted">Minha participação</h3>
              <p>{p.role}</p>
            </div>
          )}
          {p.features && (
            <div>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">Funcionalidades</h3>
              <ul className="space-y-1.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="select-none font-mono text-accent" aria-hidden="true">
                      ›
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          {p.status && (
            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Status</h3>
              <Status project={p} />
            </div>
          )}
          {p.stack.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Tecnologias</h3>
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Links</h3>
            <div className="flex flex-col items-start gap-2">
              {p.live && (
                <ExternalLink href={p.live} variant="primary">
                  Acessar aplicação
                </ExternalLink>
              )}
              {p.repo && (
                <ExternalLink href={p.repo} icon="github">
                  Código-fonte
                </ExternalLink>
              )}
              {p.extraLinks?.map((l) => (
                <ExternalLink key={l.href} href={l.href}>
                  {l.label}
                </ExternalLink>
              ))}
              {p.note && (
                <p className="flex items-center gap-2 text-xs text-muted">
                  <Icon name="lock" className="h-3.5 w-3.5" /> {p.note}
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Projects;
