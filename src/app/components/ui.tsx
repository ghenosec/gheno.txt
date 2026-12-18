"use client";

import { useEffect, useState } from "react";
import Icon, { type IconName } from "./Icon";
import Modal from "./Modal";
import { profile } from "@/data/profile";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50";
export const buttonStyles = {
  primary: `${base} bg-accent text-accent-fg hover:bg-accent/85`,
  ghost: `${base} border border-line text-fg hover:border-accent/60 hover:bg-raised`,
};

/** Link externo padronizado: nova aba, rel seguro e aviso para leitores de tela. */
export function ExternalLink({
  href,
  children,
  icon = "external",
  variant = "ghost",
}: {
  href: string;
  children: React.ReactNode;
  icon?: IconName;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonStyles[variant]}>
      <Icon name={icon} />
      {children}
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
}

/** Cabeçalho de página com o "comando" que abriu o arquivo. */
export function PageHeader({ command, title, description }: { command: string; title: string; description?: string }) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      <p className="mb-3 text-xs text-muted">
        <span className="text-accent">gheno@gh-os</span>:~$ {command}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
      {description && <p className="mt-2 max-w-2xl font-sans text-[15px] leading-relaxed text-muted">{description}</p>}
    </header>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
      {children}
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </h2>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <li className="rounded border border-line bg-raised/50 px-2 py-0.5 text-xs text-fg/85">{children}</li>;
}

/** Botão + janela de visualização do currículo (Google Drive). */
export function ResumeButton({ variant = "primary", label = "Currículo" }: { variant?: keyof typeof buttonStyles; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonStyles[variant]}>
        <Icon name="file" />
        {label}
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="curriculo.pdf"
        subtitle={profile.name}
        footer={<ExternalLink href={profile.links.resume}>Abrir no Google Drive</ExternalLink>}
      >
        <iframe src={profile.links.resumePreview} title="Currículo de Lucas Carmona Gheno" className="h-[75dvh] w-full bg-white" />
      </Modal>
    </>
  );
}

type Theme = "dark" | "light";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("gheno:theme", next);
    } catch {}
    setTheme(next);
  };

  const label = theme === "light" ? "Ativar tema escuro" : "Ativar tema claro";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`rounded-md p-1.5 text-muted transition-colors hover:bg-raised hover:text-fg ${className}`}
    >
      <Icon name={theme === "light" ? "moon" : "sun"} />
    </button>
  );
}
