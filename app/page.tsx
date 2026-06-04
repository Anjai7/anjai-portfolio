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
  testingStyle,
} from "@/lib/portfolio";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const contactLinks = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "TryHackMe", href: links.tryHackMe },
  { label: "Hack The Box", href: links.hackTheBox },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#090b0a] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090b0a]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="text-sm font-semibold tracking-[0.18em] text-zinc-100">
            ANJAI S
          </a>
          <ul className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="transition hover:text-emerald-200" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={links.resume}
            download
            className="rounded-full border border-emerald-300/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200 transition hover:border-emerald-200 hover:bg-emerald-300/10"
          >
            Resume
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="security-grid relative isolate border-b border-white/10">
          <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
            <div className="hero-copy max-w-3xl">
              <p className="mb-5 inline-flex rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                {profile.status}
              </p>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-tight text-zinc-50 sm:text-7xl lg:text-8xl">
                {profile.name}
              </h1>
              <p className="mt-6 text-xl font-semibold text-amber-200 sm:text-2xl">
                {profile.role}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                {profile.tagline}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full bg-emerald-200 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-emerald-100"
                >
                  Contact Me
                </a>
                <Link
                  href="/writeups"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-zinc-100 transition hover:-translate-y-0.5 hover:border-amber-200/70 hover:text-amber-100"
                >
                  View Reports
                </Link>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-zinc-100 transition hover:-translate-y-0.5 hover:border-emerald-200/70 hover:text-emerald-100"
                >
                  GitHub
                </a>
                <a
                  href={links.ejpt}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-zinc-100 transition hover:-translate-y-0.5 hover:border-emerald-200/70 hover:text-emerald-100"
                >
                  Verify eJPT
                </a>
              </div>
            </div>

            <aside className="scan-panel relative overflow-hidden rounded-[2rem] border border-emerald-200/20 bg-zinc-950/70 p-6 shadow-2xl shadow-emerald-950/30 sm:p-8">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
                  Current Signal
                </p>
                <div className="mt-8 flex items-end justify-between gap-6">
                  <div>
                    <p className="text-7xl font-black tracking-tight text-emerald-200 sm:text-8xl">
                      eJPT
                    </p>
                    <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">
                      Certified Jun 2026
                    </p>
                  </div>
                  <div className="hidden h-28 w-28 place-items-center rounded-full border border-emerald-200/30 bg-emerald-200/10 text-center text-[0.65rem] font-bold uppercase leading-5 tracking-[0.18em] text-emerald-100 sm:grid">
                    <span>
                      TryHackMe
                      <br />
                      Top 2%
                    </span>
                  </div>
                </div>
                <div className="mt-10 grid gap-4 text-sm text-zinc-300 sm:grid-cols-2">
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">TryHackMe Standing</p>
                    <p className="mt-1 font-semibold text-zinc-100">Top 2% with 198+ labs</p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">eJPT Credential</p>
                    <a
                      href={links.ejpt}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex font-semibold text-emerald-200 transition hover:text-emerald-100"
                    >
                      Verify on Credential.net
                    </a>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">Practice Volume</p>
                    <p className="mt-1 font-semibold text-zinc-100">198+ practical labs</p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">Assessment Flow</p>
                    <p className="mt-1 font-semibold text-zinc-100">Recon to remediation</p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">Focus</p>
                    <p className="mt-1 font-semibold text-zinc-100">Web and network VAPT</p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-zinc-500">Location</p>
                    <p className="mt-1 font-semibold text-zinc-100">{profile.location}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-b border-white/10 bg-zinc-950/60">
          <div className="mx-auto grid max-w-7xl gap-px px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {highlights.map((item) => (
              <article key={item.label} className="metric-tile py-6 sm:px-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-3 text-2xl font-black tracking-tight text-zinc-50">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="section-kicker">About</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
              Practical security work, written like a real assessment.
            </h2>
          </div>
          <div className="space-y-8">
            <p className="text-lg leading-8 text-zinc-300">{profile.about}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {testingStyle.map((item) => (
                <div key={item} className="flex gap-3 border-t border-white/10 pt-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                  <p className="text-sm leading-6 text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-zinc-500">
              {profile.education} at {profile.college}. CGPA: {profile.cgpa}.
            </p>
          </div>
        </section>

        <section id="skills" className="border-y border-white/10 bg-[#0d100f]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="max-w-3xl">
              <p className="section-kicker">Skills</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
                Tools and fundamentals for web and network testing.
              </h2>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {skills.map((group) => (
                <article key={group.category} className="border-t border-white/10 pt-6">
                  <h3 className="text-lg font-bold text-amber-100">{group.category}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="section-kicker">Experience</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
                Assessment discipline backed by daily practice.
              </h2>
            </div>
            <div className="space-y-10">
              {experiences.map((exp) => (
                <article key={exp.title} className="border-l border-emerald-200/30 pl-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {exp.period}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-zinc-50">{exp.title}</h3>
                  <p className="mt-1 text-sm text-amber-100">{exp.org}</p>
                  <ul className="mt-5 space-y-3">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-zinc-950/60">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <p className="section-kicker">Selected Work</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
                  Projects that support security thinking.
                </h2>
              </div>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="lift-link text-sm font-bold text-emerald-200"
              >
                Open GitHub <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
            <div className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-2">
              {projects.map((project) => (
                <article key={project.title} className="group border-t border-white/10 pt-6">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-zinc-50">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-amber-100">{project.stack}</p>
                    </div>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-zinc-300 transition group-hover:border-emerald-200/60 group-hover:text-emerald-100"
                    >
                      Repo
                    </a>
                  </div>
                  <dl className="mt-6 grid gap-4 text-sm leading-6 text-zinc-300">
                    <div>
                      <dt className="font-bold text-zinc-100">Challenge</dt>
                      <dd className="mt-1">{project.challenge}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-zinc-100">Approach</dt>
                      <dd className="mt-1">{project.approach}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-zinc-100">Outcome</dt>
                      <dd className="mt-1">{project.outcome}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">Reports</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
                Public write-ups with impact and remediation.
              </h2>
            </div>
            <Link href="/writeups" className="lift-link text-sm font-bold text-emerald-200">
              View all reports <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {reports.slice(0, 4).map((report) => (
              <article key={report.title} className="report-row border-t border-white/10 pt-5">
                <h3 className="text-lg font-bold text-zinc-50">{report.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{report.summary}</p>
                <a
                  href={report.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex text-sm font-bold text-amber-100 transition hover:text-amber-50"
                >
                  Open report <span aria-hidden="true" className="ml-1">-&gt;</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#0d100f]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="section-kicker">Certifications</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-50 sm:text-5xl">
                eJPT anchors the credential stack.
              </h2>
            </div>
            <div className="divide-y divide-white/10">
              {certifications.map((cert) => (
                <article key={cert.name} className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <h3 className="font-bold text-zinc-50">{cert.name}</h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {cert.issuer}
                      {"detail" in cert && cert.detail ? ` - ${cert.detail}` : ""}
                    </p>
                  </div>
                  {"link" in cert && cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-emerald-200 transition hover:text-emerald-100"
                    >
                      Verify <span aria-hidden="true">-&gt;</span>
                    </a>
                  ) : (
                    <span className="text-sm font-bold text-amber-100">Completed</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="contact-band overflow-hidden rounded-[2rem] border border-white/10 bg-emerald-200 p-8 text-zinc-950 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-700">
                  Contact
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
                  Ready for VAPT, AppSec, and cybersecurity internship work.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-800">
                  Email me for internships, junior security roles, report review, or collaboration on security tooling and write-ups.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-black text-emerald-100 transition hover:-translate-y-0.5 hover:bg-zinc-800"
                >
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phone.replaceAll(" ", "")}`}
                  className="rounded-full border border-zinc-950/20 px-5 py-3 text-sm font-black text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 border-t border-zinc-950/10 pt-6">
              {contactLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-zinc-950/20 px-4 py-2 text-sm font-bold text-zinc-900 transition hover:border-zinc-950"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={links.resume}
                download
                className="rounded-full border border-zinc-950/20 px-4 py-2 text-sm font-bold text-zinc-900 transition hover:border-zinc-950"
              >
                Download Resume
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-zinc-500 sm:px-8">
        Copyright {new Date().getFullYear()} Anjai S. Built with Next.js.
      </footer>
    </div>
  );
}
