import Link from "next/link";
import {
  certifications,
  experiences,
  highlights,
  links,
  profile,
  projects,
  reports,
  skills,
} from "@/lib/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-zinc-300">Anjai S</p>
          <ul className="flex items-center gap-4 text-sm text-zinc-400">
            <li>
              <a className="hover:text-zinc-100" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="hover:text-zinc-100" href="#skills">
                Skills
              </a>
            </li>
            <li>
              <a className="hover:text-zinc-100" href="#projects">
                Projects
              </a>
            </li>
            <li>
              <a className="hover:text-zinc-100" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-14 sm:px-8">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 sm:p-10">
          <p className="mb-4 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            {profile.status}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 text-lg text-zinc-300 sm:text-xl">{profile.role}</p>
          <p className="mt-6 max-w-3xl leading-7 text-zinc-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-300"
            >
              LinkedIn
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-zinc-400"
            >
              GitHub
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-300"
            >
              View Anjai_resume_mar2026
            </a>
            <Link
              href="/writeups"
              className="rounded-md border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-zinc-400"
            >
              View Write-ups
            </Link>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5"
            >
              <p className="text-xs uppercase tracking-wider text-zinc-500">{item.label}</p>
              <p className="mt-2 text-lg font-semibold text-zinc-100">{item.value}</p>
            </article>
          ))}
        </section>

        <section id="about" className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
          <p className="max-w-4xl leading-7 text-zinc-300">{profile.about}</p>
          <p className="text-sm text-zinc-400">
            {profile.education} · {profile.college} · {profile.location}
          </p>
        </section>

        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Skills & Tools</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {skills.map((group) => (
              <article
                key={group.category}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
              >
                <h3 className="text-base font-semibold text-zinc-100">{group.category}</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {group.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <article key={exp.title} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <h3 className="text-lg font-semibold text-zinc-100">{exp.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {exp.org} · {exp.period}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-300">
                  {exp.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Featured Projects</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              >
                <h3 className="text-lg font-semibold text-zinc-100">{project.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{project.stack}</p>
                <p className="mt-3 text-sm text-zinc-300">
                  <span className="font-semibold text-zinc-100">Challenge:</span> {project.challenge}
                </p>
                <p className="mt-2 text-sm text-zinc-300">
                  <span className="font-semibold text-zinc-100">Approach:</span> {project.approach}
                </p>
                <p className="mt-2 text-sm text-zinc-300">
                  <span className="font-semibold text-zinc-100">Outcome:</span> {project.outcome}
                </p>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-blue-300 hover:text-blue-200"
                >
                  View Repository →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">Pentest Reports</h2>
            <Link href="/writeups" className="text-sm font-semibold text-blue-300 hover:text-blue-200">
              View all write-ups →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reports.slice(0, 3).map((report) => (
              <article key={report.title} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <h3 className="text-base font-semibold text-zinc-100">{report.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{report.summary}</p>
                <a
                  href={report.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-blue-300 hover:text-blue-200"
                >
                  Open Report →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Certifications</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <article key={cert.name} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
                <h3 className="font-semibold text-zinc-100">{cert.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{cert.issuer}</p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-blue-300 hover:text-blue-200"
                >
                  Verify Credential →
                </a>
              </article>
            ))}
          </div>
          <p className="text-sm text-zinc-400">
            Additional certificates are available on LinkedIn and your public portfolio links.
          </p>
        </section>

        <section id="contact" className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Interested in internship opportunities in VAPT, AppSec, or cybersecurity operations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-zinc-100 px-4 py-2 text-zinc-950 transition hover:bg-zinc-300"
            >
              Email
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2 transition hover:border-zinc-400"
            >
              LinkedIn
            </a>
            <a
              href={links.tryHackMe}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2 transition hover:border-zinc-400"
            >
              TryHackMe
            </a>
            <a
              href={links.hackTheBox}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2 transition hover:border-zinc-400"
            >
              Hack The Box
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Anjai S · Built with Next.js
      </footer>
    </div>
  );
}
