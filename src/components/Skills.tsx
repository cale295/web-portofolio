import { skillCategories, softSkills } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Chip, Section } from "./ui";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 — Skills"
      title="Technical skills"
      intro="Technologies and tools I work with, grouped by area."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <li key={category.title}>
            <Reveal delay={(i % 3) * 70} className="h-full">
              <article className="h-full rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong">
                <h3 className="text-sm font-semibold text-foreground">{category.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-14 border-t border-border pt-8">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Soft skills</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {softSkills.map((skill) => (
            <li key={skill} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/70" />
              {skill}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
