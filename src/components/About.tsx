import { highlights, profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./ui";

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="About me">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-pretty leading-relaxed text-muted">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {highlights.map((item, i) => (
            <li key={item.label}>
              <Reveal delay={i * 70} className="h-full">
                <div className="h-full rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="mt-2 text-sm text-muted">{item.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
