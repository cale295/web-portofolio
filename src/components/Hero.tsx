import { profile } from "@/data/profile";
import { GithubIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { ButtonLink, Container } from "./ui";

function Terminal() {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/40"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-subtle">~/portfolio</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-muted">
        <code>
          <span className="text-subtle">$ </span>
          <span className="text-foreground">whoami</span>
          {"\n"}
          <span className="text-accent">vargas</span>
          {"\n\n"}
          <span className="text-subtle">$ </span>
          <span className="text-foreground">cat profile.json</span>
          {"\n"}
          {"{\n"}
          {"  "}
          <span className="text-accent-2">&quot;role&quot;</span>
          {": "}
          <span className="text-foreground">&quot;Software Engineering Student&quot;</span>
          {",\n  "}
          <span className="text-accent-2">&quot;focus&quot;</span>
          {": ["}
          <span className="text-foreground">&quot;Frontend&quot;</span>
          {", "}
          <span className="text-foreground">&quot;Web&quot;</span>
          {", "}
          <span className="text-foreground">&quot;Mobile&quot;</span>
          {"],\n  "}
          <span className="text-accent-2">&quot;stack&quot;</span>
          {": ["}
          <span className="text-foreground">&quot;React.js&quot;</span>
          {", "}
          <span className="text-foreground">&quot;Laravel&quot;</span>
          {", "}
          <span className="text-foreground">&quot;Flutter&quot;</span>
          {"],\n  "}
          <span className="text-accent-2">&quot;location&quot;</span>
          {": "}
          <span className="text-foreground">&quot;Tangerang, Indonesia&quot;</span>
          {"\n}\n\n"}
          <span className="text-subtle">$ </span>
          <span className="animate-caret inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        </code>
      </pre>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-24"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent-2/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <Reveal>
              <p className="font-mono text-sm text-accent">Hello, I&apos;m</p>
              <h1
                id="hero-title"
                className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                {profile.name}
              </h1>
              <p className="mt-5 text-lg font-medium text-muted sm:text-xl">{profile.title}</p>
              <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted">
                {profile.heroDescription}
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" variant="primary">
                View My Projects
              </ButtonLink>
              <ButtonLink href="#contact">Contact Me</ButtonLink>
              <a
                href={profile.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="text-lg" />
                github.com/{profile.github.username}
              </a>
            </Reveal>
          </div>

          <Reveal delay={200} className="min-w-0">
            <Terminal />
          </Reveal>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle transition-colors hover:text-muted sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-border-strong pt-1.5">
          <span className="animate-scroll-cue h-1.5 w-1 rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
