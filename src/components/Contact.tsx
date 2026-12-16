import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import { DownloadIcon, GithubIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { ButtonLink, Section } from "./ui";

// Checked at build time so the button never points at a missing file.
const cvPath = `/cv/${profile.cvFile}`;
const cvAvailable = existsSync(path.join(process.cwd(), "public", cvPath));

const rows = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <MailIcon />,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: <PhoneIcon />,
  },
  {
    label: "GitHub",
    value: profile.github.url.replace("https://", ""),
    href: profile.github.url,
    icon: <GithubIcon />,
    external: true,
  },
  {
    label: "Location",
    value: profile.location,
    icon: <MapPinIcon />,
  },
] as const;

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="06 — Contact"
      title="Get in touch"
      intro="I'm open to opportunities and conversations. The quickest way to reach me is by email."
    >
      <Reveal>
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <ul className="space-y-5">
            {rows.map((row) => {
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-white/[0.03] text-lg text-accent"
                  >
                    {row.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-subtle">
                      {row.label}
                    </span>
                    <span className="block break-words text-sm text-foreground">{row.value}</span>
                  </span>
                </>
              );
              return (
                <li key={row.label}>
                  {"href" in row ? (
                    <a
                      href={row.href}
                      className="flex items-center gap-4 transition-opacity hover:opacity-80"
                      {...("external" in row
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-3">
            <ButtonLink
              href={`mailto:${profile.email}`}
              variant="primary"
              icon={<MailIcon className="text-base" />}
            >
              Send Email
            </ButtonLink>
            <ButtonLink
              href={profile.github.url}
              external
              icon={<GithubIcon className="text-base" />}
            >
              Visit GitHub
            </ButtonLink>
            {cvAvailable ? (
              <a
                href={cvPath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent/50 hover:bg-white/[0.07] active:scale-[0.98]"
              >
                <DownloadIcon className="text-base" />
                Download CV
              </a>
            ) : (
              <>
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-subtle"
                >
                  <DownloadIcon className="text-base" />
                  Download CV
                </span>
                <p className="text-center text-xs text-subtle">CV will be available soon.</p>
              </>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
