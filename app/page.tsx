import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import {
  credentials,
  experience,
  profile,
  reports,
  skillRows,
} from "@/lib/portfolio";

const featuredReports = reports.filter((r) => r.featured);

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto max-w-[860px] px-6 py-10 sm:py-14">
        {/* Top bar */}
        <header className="flex flex-col gap-3 border-b border-[var(--rule)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              className="text-base font-semibold tracking-tight text-[var(--ink)]"
            >
              {profile.name}
            </a>
            <div className="sm:hidden">
              <ThemeToggle />
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[13px] text-[var(--muted)] sm:gap-x-5 sm:text-sm">
            <a href="#reports" className="transition hover:text-[var(--accent)]">
              Reports
            </a>
            <a href="#experience" className="transition hover:text-[var(--accent)]">
              Experience
            </a>
            <a href="#skills" className="transition hover:text-[var(--accent)]">
              Skills
            </a>
            <a href="#credentials" className="transition hover:text-[var(--accent)]">
              Credentials
            </a>
            <a
              href={profile.links.vaptResume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition hover:decoration-[var(--accent)] sm:inline"
            >
              Resume ↗
            </a>
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </nav>
        </header>

        {/* Intro */}
        <section className="border-b border-[var(--rule)] py-10">
          <p className="font-mono text-xs text-[var(--muted)]">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-4 max-w-[65ch] text-lg leading-[1.6] text-[var(--ink)] sm:text-[19px]">
            {profile.intro}
          </p>
          <p className="mt-3 text-sm text-[var(--muted)]">{profile.availability}.</p>

          <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={profile.links.vaptResume}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-medium text-[var(--accent)] underline decoration-[var(--accent)]/45 underline-offset-4 transition hover:decoration-[var(--accent)]"
              >
                VAPT Resume (PDF)
              </a>
              <a
                href={profile.links.appsecResume}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[var(--body)] underline decoration-[var(--rule)] underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                AppSec Resume
              </a>
            </div>
            <span className="hidden text-[var(--rule)] sm:inline">|</span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={`mailto:${profile.email}`}
                className="whitespace-nowrap text-[var(--body)] transition hover:text-[var(--accent)]"
              >
                {profile.email}
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[var(--body)] transition hover:text-[var(--accent)]"
              >
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[var(--body)] transition hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
              <a
                href={profile.links.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[var(--body)] transition hover:text-[var(--accent)]"
              >
                TryHackMe
              </a>
            </div>
          </div>
        </section>

        {/* Selected Reports — evidence first */}
        <section id="reports" className="border-b border-[var(--rule)] py-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              Selected Reports
            </h2>
            <Link
              href="/writeups"
              className="text-sm font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition hover:decoration-[var(--accent)]"
            >
              All 15 reports &amp; write-ups →
            </Link>
          </div>

          <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
            {featuredReports.map((r) => (
              <article key={r.id} className="py-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--subtle)]">
                      {r.id}
                    </span>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[16px] font-semibold tracking-tight text-[var(--ink)] underline decoration-transparent underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]/50"
                    >
                      {r.title}
                    </a>
                  </div>
                  <span className="shrink-0 pl-7 font-mono text-xs text-[var(--muted)] sm:pl-0">
                    {r.type} · {r.platform}
                  </span>
                </div>

                {/* Plain-HTML attack-chain strip — arrow sticks to the next step on wrap */}
                <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 pl-7 font-mono text-[11px] text-[var(--accent)]">
                  {r.chain.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      {i > 0 && (
                        <span className="text-[var(--arrow)]" aria-hidden="true">→</span>
                      )}
                      <span className="rounded bg-[var(--chip-bg)] px-1.5 py-0.5">
                        {step}
                      </span>
                    </span>
                  ))}
                </div>

                <p className="mt-2.5 max-w-[68ch] pl-7 text-sm leading-[1.6] text-[var(--body)]">
                  {r.summary}
                </p>
                <div className="mt-1.5 pl-7">
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Read report ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-b border-[var(--rule)] py-12">
          <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Experience
          </h2>

          <div className="space-y-9">
            {experience.map((job) => (
              <article key={`${job.company}-${job.role}`}>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-[16px] font-semibold text-[var(--ink)]">
                    {job.role}{" "}
                    <span className="font-normal text-[var(--muted)]">
                      — {job.company}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {job.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--subtle)]">{job.meta}</p>
                <ul className="mt-3 space-y-1.5 pl-4 text-sm leading-[1.6] text-[var(--body)]">
                  {job.points.map((pt) => (
                    <li key={pt} className="list-disc marker:text-[var(--arrow)]">
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="border-b border-[var(--rule)] py-12">
          <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Skills
          </h2>
          <dl className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
            {skillRows.map((row) => (
              <div
                key={row.group}
                className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs font-medium text-[var(--muted)]">
                  {row.group}
                </dt>
                <dd className="text-sm leading-[1.6] text-[var(--body)]">
                  {row.items}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Credentials & Education */}
        <section id="credentials" className="border-b border-[var(--rule)] py-12">
          <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Credentials &amp; Education
          </h2>

          <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
            {credentials.map((c) => (
              <div
                key={c.name}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[var(--ink)] underline decoration-[var(--accent)]/35 underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    {c.name}
                  </a>
                  <span className="ml-2 text-xs text-[var(--subtle)]">
                    {c.issuer}
                  </span>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {c.date} · {c.ref}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--ink)]">
                {profile.education.degree}
              </p>
              <p className="text-xs text-[var(--muted)]">
                {profile.education.school} · {profile.location}
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--muted)]">
              {profile.education.period} · CGPA {profile.education.cgpa}
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col gap-3 pt-8 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--accent)] hover:underline"
            >
              {profile.email}
            </a>{" "}
            · {profile.phone}
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              TryHackMe
            </a>
            <a
              href={profile.links.htb}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              Hack The Box
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
