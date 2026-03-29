import Link from "next/link";
import { reports } from "@/lib/portfolio";

export default function WriteupsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-lg font-semibold">Pentest Write-ups</h1>
          <Link href="/" className="text-sm font-semibold text-blue-300 hover:text-blue-200">
            ← Back to Portfolio
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-12 sm:px-8">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
          <p className="text-sm uppercase tracking-wide text-zinc-500">Reports & Case Studies</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Hands-on Security Assessments</h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-300">
            Each write-up documents attack reasoning, exploitation flow, impact analysis, and remediation guidance in a
            client-style format.
          </p>
        </section>

        <section className="grid gap-4">
          {reports.map((report) => (
            <article key={report.title} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-xl font-semibold text-zinc-100">{report.title}</h3>
              <p className="mt-3 leading-7 text-zinc-300">{report.summary}</p>
              <a
                href={report.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-blue-300 hover:text-blue-200"
              >
                Open Full Report →
              </a>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 text-sm text-zinc-300">
          <p>More updates and detailed report history are also available on Github.</p>
          <a
            href="https://github.com/Anjai7/pentest-reports/blob/main/README.md"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex font-semibold text-blue-300 hover:text-blue-200"
          >
            Open Github →
          </a>
        </section>
      </main>
    </div>
  );
}
