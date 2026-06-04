import Link from "next/link";
import { links, reports } from "@/lib/portfolio";

export default function WriteupsPage() {
  return (
    <div className="min-h-screen bg-[#090b0a] text-zinc-100">
      <header className="border-b border-white/10 bg-[#090b0a]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-sm font-semibold uppercase tracking-[0.18em]">Pentest Reports</h1>
          <Link href="/" className="text-sm font-bold text-emerald-200 transition hover:text-amber-100">
            Back to Portfolio
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 sm:px-8">
        <section className="security-grid relative isolate overflow-hidden rounded-[2rem] border border-white/10 px-6 py-12 sm:px-10">
          <div className="max-w-4xl">
            <p className="section-kicker">Reports & Case Studies</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight text-zinc-50 sm:text-6xl">
              Attack paths documented for impact, evidence, and remediation.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">
              Each write-up follows the assessment trail from enumeration to exploit reasoning, post-exploitation notes, risk, and practical fixes.
            </p>
          </div>
        </section>

        <section className="grid gap-8">
          {reports.map((report) => (
            <article key={report.title} className="report-row border-t border-white/10 pt-6">
              <div className="grid gap-5 md:grid-cols-[0.45fr_1fr_auto] md:items-start">
                <h3 className="text-2xl font-bold text-zinc-50">{report.title}</h3>
                <p className="leading-7 text-zinc-300">{report.summary}</p>
                <a
                  href={report.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-bold text-emerald-200 transition hover:text-amber-100"
                >
                  Open <span aria-hidden="true">-&gt;</span>
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="border-t border-white/10 pt-8">
          <p className="max-w-2xl text-sm leading-6 text-zinc-400">
            The GitHub report index contains the broader archive of security notes, CTF write-ups, and penetration testing documentation.
          </p>
          <a
            href={links.reports}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex text-sm font-bold text-emerald-200 transition hover:text-amber-100"
          >
            Open GitHub reports <span aria-hidden="true" className="ml-1">-&gt;</span>
          </a>
        </section>
      </main>
    </div>
  );
}
