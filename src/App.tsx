import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import { COPY, PROFILE, PROJECTS, type Lang, type ProjectCategory } from './data/portfolioData'

export default function App() {
  const [lang, setLang] = useState<Lang>('tr')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const t = COPY[lang]

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060913] text-slate-100">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-dot-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[130px]" />
        <div className="absolute top-[36%] -right-40 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-violet-600/12 blur-[120px]" />
      </div>

      {/* Top Gradient Hairline */}
      <div className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-violet-500 opacity-85" />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#060913]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-indigo-500/25 font-mono text-sm font-bold text-cyan-300 shadow-lg shadow-cyan-500/10 transition group-hover:scale-105">
              AK
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-white">{PROFILE.name}</div>
              <div className="font-mono text-[11px] text-slate-400">Front-End &amp; UI/UX</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#projects" className="transition hover:text-cyan-300">
              {t.nav.projects}
            </a>
            <a href="#experience" className="transition hover:text-cyan-300">
              {t.nav.experience}
            </a>
            <a href="#skills" className="transition hover:text-cyan-300">
              {t.nav.skills}
            </a>
            <a href="#contact" className="transition hover:text-cyan-300">
              {t.nav.contact}
            </a>
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <a
              href="#contact"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              {t.nav.cta}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300"
            >
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800/80 bg-[#080d1a]/95 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-300">
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-cyan-300">
                {t.nav.projects}
              </a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-cyan-300">
                {t.nav.experience}
              </a>
              <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-cyan-300">
                {t.nav.skills}
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-cyan-300">
                {t.nav.contact}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5">
        {/* HERO SECTION */}
        <section className="grid items-center gap-12 pt-16 pb-20 lg:grid-cols-12 lg:pt-24 lg:pb-28">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {t.hero.status}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-3 bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
              {t.hero.role}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.hero.bio}
            </p>

            {/* Primary Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:translate-y-[-1px] hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                {t.hero.btnProjects}
              </a>
              <a
                href="/cv/Aliye_Kucukcirik_CV.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20 hover:text-white"
              >
                <FileText className="h-4 w-4" />
                {lang === 'tr' ? 'CV (PDF)' : 'Resume (PDF)'}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
                {t.hero.btnGithub}
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>

            {/* Social / Meta Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {PROFILE.location[lang]}
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                linkedin.com/in/aliyekucukcirik
              </a>
            </div>
          </div>

          {/* Right Developer Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-black/50">
              <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  developer.config.ts
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300 sm:text-[13px]">
                <code>
                  <span className="text-violet-400">export const</span>{' '}
                  <span className="text-cyan-300">aliye</span> = {'{\n'}
                  {'  '}role: <span className="text-emerald-300">&apos;Front-End &amp; UI/UX&apos;</span>,{'\n'}
                  {'  '}web: [<span className="text-amber-300">&apos;React&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;TS&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Tailwind&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Bootstrap 5&apos;</span>],{'\n'}
                  {'  '}mobile: [<span className="text-amber-300">&apos;Flutter&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;WebRTC&apos;</span>],{'\n'}
                  {'  '}data: [<span className="text-amber-300">&apos;REST API&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;MS SQL&apos;</span>],{'\n'}
                  {'  '}design: <span className="text-emerald-300">&apos;Figma → Clean Code&apos;</span>,{'\n'}
                  {'};'}
                </code>
              </pre>

              {/* 2x2 Quick Stat Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {t.hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-800/90 bg-slate-950/60 px-4 py-3"
                  >
                    <div className="text-base font-bold text-white">{stat.value}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
                {t.projects.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t.projects.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {t.projects.subtitle}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'web', 'mobile', '3d-ui'] as ProjectCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                      : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {t.projects.filters[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="glass-card group flex flex-col justify-between rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full bg-gradient-to-r ${project.accent} px-3 py-1 font-mono text-[11px] font-semibold text-slate-100 ring-1 ring-white/10`}
                    >
                      {project.badge[lang]}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-400/30 transition hover:bg-cyan-500/25"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {t.projects.liveBtn}
                        </a>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          {t.projects.codeBtn}
                        </a>
                      ) : (
                        <span className="rounded-lg border border-slate-800 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-500">
                          {t.projects.privateBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white transition group-hover:text-cyan-200">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description[lang]}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                    {project.highlights[lang].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="scroll-mt-24 py-16">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.experience.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.experience.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.experience.subtitle}
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {t.experience.items.map((item, idx) => (
                <div key={item.title} className="glass-card rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-3 py-1 font-mono text-xs font-semibold text-indigo-300 ring-1 ring-indigo-400/30">
                      {idx === 0 ? <Briefcase className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{item.period}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300">{item.org}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certificates Sidebar Card */}
            <div className="lg:col-span-4">
              <div className="glass-card h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <Award className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-white">{t.experience.certsTitle}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {t.experience.certs.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-center gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-sm text-slate-200"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24 py-16">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.skills.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.skills.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.skills.subtitle}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.skills.groups.map((group, idx) => (
              <div key={group.title} className="glass-card rounded-3xl p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/25">
                    {idx === 0 ? (
                      <Code2 className="h-4 w-4" />
                    ) : idx === 1 ? (
                      <Layers className="h-4 w-4" />
                    ) : (
                      <Terminal className="h-4 w-4" />
                    )}
                  </span>
                  <h3 className="text-base font-bold text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24 pt-12 pb-24">
          <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />

            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Mail className="h-4 w-4" />
                {t.contact.sendMail}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                {copied ? t.contact.copied : PROFILE.email}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                LinkedIn
              </a>

              <a
                href="/cv/Aliye_Kucukcirik_CV.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20 hover:text-white"
              >
                <FileText className="h-4 w-4" />
                {lang === 'tr' ? 'CV (PDF)' : 'Resume (PDF)'}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/70 py-8 text-center text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} — {t.contact.footer}
        </p>
      </footer>
    </div>
  )
}
