import { Chip, PageHeader } from "../components/ui";
import { experiences, formatPeriod } from "@/data/experience";

const Experience = () => (
  <div>
    <PageHeader
      command="tail experiencia.log"
      title="Experiência"
      description="Da startup própria no agronegócio ao desenvolvimento de uma plataforma em produção."
    />

    <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
      {experiences.map((exp) => {
        const { range, duration } = formatPeriod(exp.start, exp.end);
        const isCurrent = !exp.end;
        return (
          <li key={exp.company} className="relative">
            <span
              className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-surface sm:-left-[37px] ${
                isCurrent ? "bg-accent shadow-[0_0_10px_rgb(var(--accent))]" : "bg-muted"
              }`}
              aria-hidden="true"
            />
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="capitalize">{range}</span>
              <span aria-hidden="true">·</span>
              <span suppressHydrationWarning>{duration}</span>
              {isCurrent && (
                <span className="rounded border border-accent/40 bg-accent/10 px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-accent">
                  Atual
                </span>
              )}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{exp.company}</h2>
            {exp.role && <p className="mt-0.5 text-sm text-accent">{exp.role}</p>}
            <p className="mt-1 text-xs text-muted">
              {exp.type} · {exp.location}
            </p>

            <p className="mt-4 max-w-3xl font-sans text-[15px] leading-relaxed text-fg/80">{exp.companyDescription}</p>

            <ul className="mt-4 max-w-3xl space-y-1.5 font-sans text-sm text-fg/85">
              {exp.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="select-none font-mono text-accent" aria-hidden="true">
                    ›
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
              {exp.stack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  </div>
);

export default Experience;
