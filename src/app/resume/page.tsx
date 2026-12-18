"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Home from "../pages/Home";
import About from "../pages/About";
import Experience from "../pages/Experience";
import Highlights from "../pages/Highlights";
import Projects from "../pages/Projects";
import Icon, { type IconName } from "../components/Icon";
import { sections, type SectionId } from "../components/sections";
import { ResumeButton, ThemeToggle } from "../components/ui";
import { profile } from "@/data/profile";

const pages: Record<SectionId, React.FC> = {
  home: Home,
  about: About,
  experience: Experience,
  projects: Projects,
  highlights: Highlights,
};

const readHash = (): SectionId => {
  const id = window.location.hash.slice(1);
  return sections.some((s) => s.id === id) ? (id as SectionId) : "home";
};

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {now?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) ?? "--:--"}
    </time>
  );
}

const Desktop = () => {
  const [active, setActive] = useState<SectionId>("home");
  const windowRef = useRef<HTMLElement>(null);
  const router = useRouter();

  // A seção ativa vive na URL (#sobre etc.): links diretos e botão voltar funcionam.
  useEffect(() => {
    setActive(readHash());
    const onHash = () => {
      setActive(readHash());
      windowRef.current?.scrollTo({ top: 0 });
      window.scrollTo({ top: 0 });
      windowRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const current = sections.find((s) => s.id === active)!;
  const ActiveSection = pages[active];

  const closeWindow = useCallback(() => {
    if (active === "home") router.push("/");
    else window.location.hash = "home";
  }, [active, router]);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg md:h-dvh md:overflow-hidden">
      <button
        type="button"
        onClick={() => windowRef.current?.focus()}
        className="sr-only z-50 rounded bg-accent px-3 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Pular para o conteúdo
      </button>

      {/* Barra de menu do sistema */}
      <header className="sticky top-0 z-30 flex h-11 shrink-0 items-center gap-3 border-b border-line bg-surface/95 px-3 text-xs backdrop-blur sm:px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-wide hover:text-accent" title="Voltar à tela inicial">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent))]" aria-hidden="true" />
          GH-OS
        </Link>
        <span className="hidden text-muted sm:inline">/home/gheno/{current.file}</span>
        <span className="ml-auto flex items-center gap-1 text-muted">
          <span className="mr-2 hidden sm:inline">
            <Clock />
          </span>
          <ThemeToggle />
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Explorador lateral (desktop) */}
        <aside className="hidden w-72 shrink-0 flex-col border-r border-line bg-surface md:flex">
          <div className="border-b border-line px-5 py-5">
            <p className="text-sm font-semibold">{profile.shortName}</p>
            <p className="mt-0.5 text-xs text-muted">{profile.role}</p>
          </div>
          <nav aria-label="Seções" className="flex-1 overflow-y-auto px-3 py-4">
            <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">~/gheno</p>
            <ul className="space-y-0.5">
              {sections.map((s) => {
                const isActive = s.id === active;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors ${
                        isActive ? "bg-accent/10 text-fg" : "text-muted hover:bg-raised hover:text-fg"
                      }`}
                    >
                      <span
                        className={`absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-accent transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                        aria-hidden="true"
                      />
                      <Icon name={s.icon} className={`h-4 w-4 ${isActive ? "text-accent" : ""}`} />
                      <span className="flex-1">{s.label}</span>
                      <span className="text-[11px] text-muted/70">{s.file}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-line p-4">
            <ResumeButton variant="ghost" label="Ver currículo" />
            <div className="flex items-center gap-1 text-muted">
              {[
                { href: profile.links.github, icon: "github", label: "GitHub" },
                { href: profile.links.linkedin, icon: "linkedin", label: "LinkedIn" },
                { href: `mailto:${profile.links.email}`, icon: "mail", label: "E-mail" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  title={l.label}
                  className="rounded-md p-2 transition-colors hover:bg-raised hover:text-fg"
                >
                  <Icon name={l.icon as IconName} />
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Janela da aplicação */}
        <main className="flex min-w-0 flex-1 flex-col p-0 pb-16 md:p-5 md:pb-5">
          <section
            aria-label={current.label}
            className="flex min-h-0 flex-1 flex-col overflow-hidden border-line bg-surface md:rounded-lg md:border md:shadow-window"
          >
            <div className="flex h-10 shrink-0 items-center gap-3 border-b border-line bg-raised/50 px-4 text-xs">
              <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              </span>
              <Icon name="file" className="h-3.5 w-3.5 text-muted" />
              <span className="font-medium">{current.file}</span>
              <button
                type="button"
                onClick={closeWindow}
                aria-label={active === "home" ? "Desligar e voltar à tela inicial" : "Fechar arquivo e voltar ao início"}
                title={active === "home" ? "Desligar" : "Fechar"}
                className="ml-auto rounded p-1 text-muted transition-colors hover:bg-raised hover:text-fg"
              >
                <Icon name={active === "home" ? "power" : "close"} className="h-3.5 w-3.5" />
              </button>
            </div>
            <article
              ref={windowRef}
              tabIndex={-1}
              className="min-h-0 flex-1 overflow-y-auto focus:outline-none"
            >
              <div key={active} className="mx-auto max-w-5xl animate-enter px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
                <ActiveSection />
              </div>
            </article>
          </section>
        </main>
      </div>

      {/* Dock inferior (mobile) */}
      <nav
        aria-label="Seções"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-5">
          {sections.map((s) => {
            const isActive = s.id === active;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 py-2 text-[10px] transition-colors ${isActive ? "text-accent" : "text-muted"}`}
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Desktop;
