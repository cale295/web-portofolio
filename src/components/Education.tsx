import { education } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./ui";

export function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Education">
      <ol className="relative space-y-6 border-l border-border pl-8">
        {education.map((item, i) => (
          <li key={item.school} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[37px] top-6 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
            />
            <Reveal delay={i * 80}>
              <article className="rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong">
                <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-foreground">{item.school}</h3>
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                </header>
                <p className="mt-1 text-sm text-muted">{item.program}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
