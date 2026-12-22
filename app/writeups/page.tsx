import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { githubWriteups, profile, reports } from "@/lib/portfolio";

export const metadata = {
  title: "Reports & Write-ups — Anjai S",
  description:
    "All independent lab pentest reports, CVE analysis, and CTF write-ups by Anjai S.",
};

export default function WriteupsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto max-w-[860px] px-6 py-10 sm:py-14">
        <header className="flex items-center justify-between gap-4 border-b border-[var(--rule)] pb-5">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition hover:decoration-[var(--accent)]"
          >
            ← {profile.name}
          </Link>
          <div className="flex items-center gap-5">
            <a
              href={profile.links.reportsRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              pentest-reports ↗
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main className="py-10">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
            Reports &amp; Write-ups
          </h1>
          <p className="mt-2 max-w-[65ch] text-sm leading-[1.6] text-[var(--muted)]">
            All work below was performed on authorized lab environments (TryHackMe, Hack The Box, and controlled local labs).
          </p>

          <section className="mt-10">
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              Notion Reports ({reports.length})
            </h2>
            <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {reports.map((r) => (
                <article key={r.id} className="py-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-medium text-[var(--ink)] underline decoration-transparent underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]/50"
                    >
                      {r.title}
                    </a>
                    <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                      {r.type} · {r.platform}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] text-[var(--accent)]">
                    {r.chain.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1.5">
                        <span>{step}</span>
                        {i < r.chain.length - 1 && (
                          <span className="text-[var(--arrow)]">→</span>
                        )}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1.5 text-sm leading-[1.55] text-[var(--body)]">
                    {r.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              GitHub CTF Write-ups ({githubWriteups.length})
            </h2>
            <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {githubWriteups.map((w) => (
                <article key={w.title} className="py-3.5">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[var(--ink)] underline decoration-transparent underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]/50"
                    >
                      {w.title}
                    </a>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {w.platform} · GitHub ↗
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-[1.55] text-[var(--body)]">
                    {w.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
