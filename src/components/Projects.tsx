import snapshotData from "@/data/repos.json";
import type { RepoSnapshot } from "@/lib/github";
import { ProjectsExplorer } from "./ProjectsExplorer";
import { Section } from "./ui";

// Snapshot written by scripts/fetch-repos.mjs at build time.
const snapshot = snapshotData as unknown as RepoSnapshot;

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 — Projects"
      title="Projects"
      intro="Public repositories from my GitHub account, synced automatically. Not every repository is a finished or professional project — forks are labelled, and empty repositories are hidden."
    >
      <ProjectsExplorer snapshot={snapshot} />
    </Section>
  );
}
