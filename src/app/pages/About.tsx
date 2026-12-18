"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "../components/Modal";
import Icon from "../components/Icon";
import { ExternalLink, PageHeader, ResumeButton, SectionTitle, buttonStyles } from "../components/ui";
import {
  certificates,
  drivePreview,
  levelLabels,
  profile,
  skills,
  workflow,
  type Certificate,
  type Level,
} from "@/data/profile";

function LevelMeter({ level }: { level: Level }) {
  return (
    <span className="flex gap-0.5" title={levelLabels[level]}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-1.5 w-3 rounded-sm ${n <= level ? "bg-accent" : "bg-line"}`} aria-hidden="true" />
      ))}
      <span className="sr-only">{levelLabels[level]}</span>
    </span>
  );
}

const About = () => {
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  return (
    <div>
      <PageHeader command="cat sobre.txt" title="Sobre mim" />

      <section className="grid gap-8 md:grid-cols-[13rem_1fr]">
        <div>
          <Image
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            width={795}
            height={850}
            sizes="(min-width: 768px) 208px, 160px"
            className="w-40 rounded-lg border border-line object-cover md:w-full"
          />
          <p className="mt-4 font-semibold">{profile.name}</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted">
            <img src="https://flagcdn.com/w40/br.png" alt="" width={20} height={14} className="rounded-sm" />
            {profile.location}
          </p>
        </div>

        <div>
          <div className="space-y-4 font-sans text-[15px] leading-relaxed text-fg/85">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <ResumeButton />
            <ExternalLink href={profile.links.github} icon="github">
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.links.linkedin} icon="linkedin">
              LinkedIn
            </ExternalLink>
            <a href={`mailto:${profile.links.email}`} className={buttonStyles.ghost}>
              <Icon name="mail" />
              {profile.links.email}
            </a>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <SectionTitle>Como trabalho</SectionTitle>
        <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {workflow.map((step, i) => (
            <li key={step.title} className="flex gap-4 bg-surface p-4">
              <span className="text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-sm font-medium">{step.title}</p>
                <p className="mt-0.5 font-sans text-sm text-muted">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <SectionTitle>Tecnologias</SectionTitle>
        <p className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          {([3, 2, 1] as Level[]).map((l) => (
            <span key={l} className="flex items-center gap-2">
              <LevelMeter level={l} /> {levelLabels[l]}
            </span>
          ))}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="rounded-lg border border-line p-4">
              <h3 className="mb-3 text-sm font-semibold">{group.category}</h3>
              <ul className="space-y-2">
                {group.items.map(([name, level]) => (
                  <li key={name} className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-sans text-fg/85">{name}</span>
                    <LevelMeter level={level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionTitle>Formação e certificados</SectionTitle>
        <ul className="divide-y divide-line rounded-lg border border-line">
          {certificates.map((c) => (
            <li key={c.title} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="text-sm font-medium">{c.title}</p>
                <p className="mt-0.5 font-sans text-sm text-muted">
                  {c.area} · {c.issuer}
                </p>
              </div>
              <span className="text-xs text-muted">{c.date}</span>
              <button type="button" onClick={() => setCertificate(c)} className={buttonStyles.ghost}>
                Ver certificado
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Modal
        open={!!certificate}
        onClose={() => setCertificate(null)}
        title={certificate?.title ?? ""}
        subtitle={certificate ? `${certificate.issuer} · ${certificate.date}` : undefined}
        footer={certificate && <ExternalLink href={certificate.link}>Abrir no Google Drive</ExternalLink>}
      >
        {certificate && (
          <iframe src={drivePreview(certificate.link)} title={certificate.title} className="h-[70dvh] w-full bg-white" />
        )}
      </Modal>
    </div>
  );
};

export default About;
