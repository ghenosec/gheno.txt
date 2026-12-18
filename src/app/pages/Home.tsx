import Image from "next/image";
import Icon from "../components/Icon";
import { sections } from "../components/sections";
import { ExternalLink, ResumeButton, buttonStyles } from "../components/ui";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";

const Home = () => {
  const current = experiences.find((e) => !e.end);
  const featured = projects.filter((p) => p.tier === "featured");

  return (
    <div className="space-y-12">
      <section className="flex flex-col gap-8 sm:flex-row sm:items-center">
        <Image
          src="/pc-art.png"
          alt=""
          width={256}
          height={256}
          priority
          className="h-28 w-28 shrink-0 [image-rendering:pixelated] sm:h-36 sm:w-36"
        />
        <div>
          <p className="text-xs text-muted">
            <span className="text-accent">gheno@gh-os</span>:~$ cat readme.txt
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{profile.name}</h1>
          <p className="mt-2 text-accent">{profile.role}</p>
          <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-fg/80">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#projects" className={buttonStyles.primary}>
              Ver projetos <Icon name="arrow" />
            </a>
            <ResumeButton variant="ghost" />
            <ExternalLink href={profile.links.github} icon="github">
              GitHub
            </ExternalLink>
          </div>
        </div>
      </section>

      {current && (
        <section className="rounded-lg border border-line bg-raised/40 p-4 text-sm">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
              agora
            </span>
            <span className="font-sans text-fg/85">
              Desenvolvendo na <strong className="font-semibold text-fg">{current.company}</strong>
              <span className="text-muted">
                {" "}
                · {current.location} · {current.type}
              </span>
            </span>
          </p>
        </section>
      )}

      {/* Listagem estilo `ls -l` dos arquivos do sistema */}
      <section aria-labelledby="ls-title">
        <h2 id="ls-title" className="mb-3 text-xs text-muted">
          <span className="text-accent">gheno@gh-os</span>:~$ ls -l ~/gheno
        </h2>
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line">
          {sections
            .filter((s) => s.id !== "home")
            .map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex items-center gap-4 px-4 py-3 text-sm transition-colors hover:bg-raised"
                >
                  <span className="hidden w-24 text-xs text-muted sm:block" aria-hidden="true">
                    {s.file.endsWith("/") ? "drwxr-xr-x" : "-rw-r--r--"}
                  </span>
                  <Icon name={s.icon} className="h-4 w-4 text-accent" />
                  <span className="w-36 font-medium group-hover:text-accent">{s.file}</span>
                  <span className="hidden flex-1 font-sans text-muted md:block">{s.description}</span>
                  <Icon name="arrow" className="ml-auto h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-xs text-muted">
          <span className="text-accent">gheno@gh-os</span>:~$ ls ~/gheno/projetos --destaque
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {featured.map((p) => (
            <li key={p.slug} className="rounded-lg border border-line p-4">
              <p className="flex items-center justify-between gap-2">
                <span className="font-semibold">{p.name}</span>
                {p.status && <span className="text-[11px] text-muted">{p.status}</span>}
              </p>
              <p className="mt-1 font-sans text-sm text-muted">{p.type}</p>
            </li>
          ))}
        </ul>
      </section>

      <details className="group rounded-lg border border-line text-sm">
        <summary className="cursor-pointer list-none px-4 py-3 text-muted transition-colors hover:text-fg">
          <span className="text-accent">$</span> cat sobre-o-sistema.md{" "}
          <span className="ml-1 inline-block transition-transform group-open:rotate-90">›</span>
        </summary>
        <div className="space-y-3 border-t border-line px-4 py-4 font-sans leading-relaxed text-fg/80">
          <p>
            O Gheno.txt imita a inicialização de um sistema operacional: depois de “ligar”, ele abre arquivos de texto com
            informações sobre mim e o meu trabalho.
          </p>
          <p>
            A ideia começou com base em um projeto em{" "}
            <a href="https://svelte.dev" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Svelte
            </a>
            , convertido para TypeScript e construído com{" "}
            <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Next.js
            </a>
            . O código é aberto sob licença MIT e segue em evolução — se encontrar algum problema,{" "}
            <a
              href="https://github.com/ghenosec/gheno.txt/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              abra uma issue
            </a>
            .
          </p>
        </div>
      </details>
    </div>
  );
};

export default Home;
