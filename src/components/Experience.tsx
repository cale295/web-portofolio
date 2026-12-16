import { experience } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./ui";

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 — Experience" title="Work experience">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
            />
            <Reveal>
              <article className="rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-8">
                <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                  <p className="font-mono text-xs text-accent">{job.period}</p>
                </header>
                <p className="mt-1 text-sm text-muted">{job.company}</p>

                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
