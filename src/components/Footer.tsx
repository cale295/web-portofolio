import { profile } from "@/data/profile";
import { CurrentYear } from "./CurrentYear";
import { GithubIcon } from "./Icons";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title}</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <GithubIcon className="text-base" />
            github.com/{profile.github.username}
          </a>
          <p className="text-xs text-subtle">
            © <CurrentYear /> {profile.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
