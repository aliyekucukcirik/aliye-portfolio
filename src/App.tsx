import { useEffect, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import {
  COPY,
  DISCIPLINES,
  PROFILE,
  PROJECTS,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData'
import { ProjectVisual } from './components/ProjectVisual'

export default function App() {
  const [lang, setLang] = useState<Lang>('tr')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [activeSkillTab, setActiveSkillTab] = useState<number>(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeSection, setActiveSection] = useState<string>('top')
  const [scrollPct, setScrollPct] = useState<number>(0)
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 })

  const t = COPY[lang]

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  // Top progress bar & active nav tracking
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0)

      const sections = ['contact', 'experience', 'skills', 'projects', 'about', 'top']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          setActiveSection(id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Subtle ambient hero spotlight following pointer (native cursor untouched)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      setMousePos({ x, y })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Close project modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.1 },
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [activeCategory, activeSkillTab, lang])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const navItems = [
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ]

  const activeDiscipline = DISCIPLINES[activeSkillTab]

  return (
    <div className="relative min-h-screen bg-[#07080D] text-[#FAF8F5]">
      {/* TOP LUXURY GRADIENT SCROLL PROGRESS BAR */}
      <div className="fixed top-0 right-0 left-0 z-[60] h-[3px] bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-400 transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* SUBTLE AMBIENT LIGHTING + STUDIO GRID */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-studio-grid absolute inset-0 opacity-75" />
        <div
          className="absolute h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.07] blur-[140px] transition-all duration-700"
          style={{ left: `${mousePos.x}%`, top: `${mousePos.y}%` }}
        />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-rose-500/[0.06] blur-[140px]" />
      </div>

      {/* CENTERED FLOATING GLASS DOCK NAVBAR */}
      <header className="fixed top-5 right-0 left-0 z-50 px-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/12 bg-[#0D0F18]/80 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-4">
          {/* Bespoke Geometric Prism SVG Logo */}
          <a href="#top" className="group flex items-center gap-2.5 pl-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-400/20 via-rose-400/20 to-fuchsia-400/20 ring-1 ring-amber-300/35 transition group-hover:scale-105 group-hover:ring-amber-300/70">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3L20 19H15.6L12 11.4L8.4 19H4L12 3Z"
                  fill="url(#logoGrad)"
                />
                <circle cx="12" cy="18.2" r="2" fill="#F59E0B" />
                <defs>
                  <linearGradient id="logoGrad" x1="4" y1="3" x2="20" y2="19" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FDE68A" />
                    <stop offset="0.55" stopColor="#F59E0B" />
                    <stop offset="1" stopColor="#FB7185" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white">
              Aliye<span className="text-amber-400">.</span>
            </span>
          </a>

          {/* Center Pill Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-400/20 to-rose-400/20 text-amber-200 ring-1 ring-amber-400/35'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <a
              href="/cv/Aliye_Kucukcirik_CV.html"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-1.5 text-xs font-bold text-[#07080D] transition hover:brightness-110"
            >
              CV
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-slate-200"
            >
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="mx-auto mt-2.5 max-w-4xl rounded-3xl border border-white/12 bg-[#0D0F18]/95 p-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/cv/Aliye_Kucukcirik_CV.html"
                target="_blank"
                rel="noreferrer"
                className="mt-1 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-2.5 text-center text-sm font-bold text-[#07080D]"
              >
                {t.hero.btnCv}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* FLOATING GLASS BACK-TO-TOP PILL BUTTON */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yukarı Çık"
        className={`fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-[#10121C]/90 px-4 py-2.5 text-xs font-semibold text-amber-100 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400 hover:text-[#07080D] sm:right-7 sm:bottom-7 ${
          scrollPct > 8 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5 stroke-[2.5]" />
        <span>{lang === 'tr' ? 'Yukarı' : 'Top'}</span>
      </button>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* ASYMMETRIC ARCHITECTURAL BENTO HERO */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{t.hero.status}</span>
              </div>

              <h1 className="font-display mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
                {lang === 'tr' ? (
                  <>
                    Tasarımı{' '}
                    <span className="font-serif-italic bg-gradient-to-r from-amber-300 via-rose-300 to-fuchsia-300 bg-clip-text font-normal text-transparent">
                      canlı koda
                    </span>{' '}
                    dönüştüren Front-End Geliştirici.
                  </>
                ) : (
                  <>
                    Turning refined design into{' '}
                    <span className="font-serif-italic bg-gradient-to-r from-amber-300 via-rose-300 to-fuchsia-300 bg-clip-text font-normal text-transparent">
                      living interfaces.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-base font-medium text-amber-200/90">
                {PROFILE.name} — {t.hero.role}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.hero.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-400 px-6 py-3 text-sm font-bold text-[#07080D] shadow-[0_8px_30px_rgba(245,158,11,0.24)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  {t.hero.btnProjects}
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </a>

                <a
                  href="/cv/Aliye_Kucukcirik_CV.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:bg-white/[0.08]"
                >
                  <FileText className="h-4 w-4 text-amber-300" />
                  {t.hero.btnCv}
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
                >
                  {t.nav.contact}
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  {PROFILE.location[lang]}
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-amber-200"
                >
                  <Github className="h-3.5 w-3.5 text-amber-400" />
                  github.com/aliyekucukcirik
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-amber-200"
                >
                  <Linkedin className="h-3.5 w-3.5 text-amber-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right Interactive Bento Showcase Grid */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
              {/* Spotlight Internship Card */}
              <div className="studio-card relative col-span-2 overflow-hidden rounded-3xl p-5">
                <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-gradient-to-br from-amber-400/25 to-rose-500/25 blur-2xl" />
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-200">
                    WORKSOFT YAZILIM STAJI
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">2026</span>
                </div>
                <div className="font-display mt-3 text-lg font-bold text-white">
                  {lang === 'tr' ? 'Personellerim UI/UX & React' : 'Personellerim UI/UX & React'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {lang === 'tr'
                    ? 'Figma üzerinde kurgulanan modern arayüzlerin React ve Bootstrap 5 ile canlı uygulamaya dönüştürülmesi.'
                    : 'Translating Figma product redesigns directly into production React & Bootstrap 5 interfaces.'}
                </p>
              </div>

              {/* Stat Card 1 */}
              <div className="studio-card rounded-3xl p-5">
                <div className="font-display bg-gradient-to-r from-amber-300 to-rose-300 bg-clip-text text-3xl font-extrabold text-transparent">
                  8+
                </div>
                <div className="mt-1 text-xs font-semibold text-white">
                  {lang === 'tr' ? 'Öne Çıkan Proje' : 'Featured Projects'}
                </div>
                <div className="mt-1 text-[11px] text-slate-400">Web, Flutter &amp; 3D WebGL</div>
              </div>

              {/* Stat Card 2 */}
              <div className="studio-card rounded-3xl p-5">
                <div className="font-display bg-gradient-to-r from-rose-300 to-fuchsia-300 bg-clip-text text-3xl font-extrabold text-transparent">
                  2
                </div>
                <div className="mt-1 text-xs font-semibold text-white">
                  {lang === 'tr' ? 'Canlı Vercel Demo' : 'Live Vercel Demos'}
                </div>
                <div className="mt-1 text-[11px] text-slate-400">Three.js &amp; Bootstrap 5</div>
              </div>

              {/* Quick Stack Strip Card */}
              <div className="studio-card col-span-2 rounded-3xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-4 w-4 text-amber-400" />
                    {lang === 'tr' ? 'Temel Teknoloji Yığını' : 'Core Tech Stack'}
                  </span>
                  <span className="font-mono text-[10px] text-amber-300">FULL FLOW</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['React 19', 'TypeScript', 'Tailwind', 'Bootstrap 5', 'Flutter', 'Figma', 'REST API', 'MS SQL'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISUAL BENTO PROJECTS SHOWCASE */}
        <section id="projects" className="scroll-mt-28 py-20">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                {lang === 'tr' ? 'PORTFÖY VİTRİNİ' : 'PORTFOLIO SHOWCASE'}
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {lang === 'tr' ? (
                  <>
                    Seçili{' '}
                    <span className="font-serif-italic font-normal text-amber-300">Projelerim</span>
                  </>
                ) : (
                  <>
                    Selected <span className="font-serif-italic font-normal text-amber-300">Work</span>
                  </>
                )}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                {lang === 'tr'
                  ? 'Detaylı mimariyi incelemek için herhangi bir proje kartına tıklayabilir veya canlı demoları açabilirsiniz.'
                  : 'Click any project card for architecture details, or launch live demos and source repositories.'}
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#10121B] p-1.5">
              {(['all', 'web', 'mobile', '3d-ui'] as ProjectCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-[#07080D]'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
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
                onClick={() => setSelectedProject(project)}
                className="studio-card reveal group flex cursor-pointer flex-col justify-between rounded-3xl p-5 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div>
                  {/* Custom Stylized UI Preview */}
                  <ProjectVisual id={project.id} />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                      {project.badge[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition group-hover:text-amber-300">
                      {lang === 'tr' ? 'Detaylar' : 'Details'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold text-white transition group-hover:text-amber-200">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-rose-300/90">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold text-amber-200 ring-1 ring-amber-400/35 transition hover:bg-amber-400 hover:text-[#07080D]"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
                      >
                        <Github className="h-3 w-3" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE TABBED SKILLS MATRIX */}
        <section id="skills" className="scroll-mt-28 py-20">
          <div className="reveal">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              {lang === 'tr' ? 'TEKNİK YETKİNLİKLER' : 'TECHNICAL CAPABILITIES'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {lang === 'tr' ? (
                <>
                  Uzmanlık{' '}
                  <span className="font-serif-italic font-normal text-rose-300">Alanlarım</span>
                </>
              ) : (
                <>
                  Core <span className="font-serif-italic font-normal text-rose-300">Expertise</span>
                </>
              )}
            </h2>
          </div>

          <div className="reveal studio-card mt-8 rounded-3xl p-6 sm:p-8">
            {/* Interactive Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-5">
              {DISCIPLINES.map((disc, idx) => (
                <button
                  key={disc.num}
                  type="button"
                  onClick={() => setActiveSkillTab(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeSkillTab === idx
                      ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-[#07080D]'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-amber-400/40 hover:text-white'
                  }`}
                >
                  {disc.title[lang]}
                </button>
              ))}
            </div>

            {/* Active Tab Content */}
            <div className="mt-7 grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono text-xs text-amber-300">{activeDiscipline.subtitle[lang]}</div>
                <h3 className="font-display mt-2 text-2xl font-bold text-white">
                  {activeDiscipline.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeDiscipline.summary[lang]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                {activeDiscipline.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-amber-400/40 hover:bg-white/[0.06]"
                  >
                    <div className="text-sm font-bold text-white">{tool.name}</div>
                    <div className="mt-1 font-mono text-[11px] text-amber-200/80">
                      {tool.role[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VERTICAL SPLIT TIMELINE: EXPERIENCE, EDUCATION & CERTIFICATES */}
        <section id="experience" className="scroll-mt-28 py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Sticky Intro + BTK Certificates */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                  {lang === 'tr' ? 'DENEYİM & EĞİTİM' : 'EXPERIENCE & EDUCATION'}
                </span>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {lang === 'tr' ? (
                    <>
                      Kariyer{' '}
                      <span className="font-serif-italic font-normal text-amber-300">Yolculuğum</span>
                    </>
                  ) : (
                    <>
                      My <span className="font-serif-italic font-normal text-amber-300">Journey</span>
                    </>
                  )}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {lang === 'tr'
                    ? 'Sektörel staj deneyimim, üniversite topluluk liderliğim ve teknik sertifikalarım.'
                    : 'Industry internship experience, student society leadership, and verified certificates.'}
                </p>

                <div className="studio-card mt-7 rounded-3xl p-6">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Award className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold tracking-wider">
                      {t.experience.certsTitle}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {t.experience.certs.map((cert) => (
                      <span
                        key={cert}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Clean Vertical Timeline */}
            <div className="relative space-y-6 border-l border-white/12 pl-6 lg:col-span-7">
              {t.experience.items.map((item) => (
                <div key={item.num} className="reveal studio-card relative rounded-3xl p-6">
                  <span className="absolute top-7 -left-[31px] h-3 w-3 rounded-full border-2 border-[#07080D] bg-gradient-to-r from-amber-400 to-rose-400" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-400/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{item.period}</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-0.5 text-sm font-medium text-rose-300">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WARM STUDIO CONTACT CARD */}
        <section id="contact" className="scroll-mt-24 pt-10 pb-24">
          <div className="reveal studio-card relative overflow-hidden rounded-[32px] p-8 text-center sm:p-14">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400/20 via-rose-400/20 to-fuchsia-400/20 blur-3xl" />

            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
              {lang === 'tr' ? 'İLETİŞİM' : 'CONTACT'}
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {t.contact.headline1}{' '}
              <span className="font-serif-italic font-normal text-amber-300">
                {t.contact.headline2}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-400 px-6 py-3 text-sm font-bold text-[#07080D] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Mail className="h-4 w-4" />
                {t.contact.sendMail}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-semibold text-white transition hover:border-amber-400/50 hover:text-amber-200"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                {copied ? t.contact.copied : PROFILE.email}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <Linkedin className="h-4 w-4 text-amber-300" />
                LinkedIn
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <Github className="h-4 w-4 text-amber-300" />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN MINIMAL FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span className="font-mono">© {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="font-mono">{PROFILE.location[lang]}</span>
        </div>
      </footer>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="studio-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Kapat"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-300 hover:border-white/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[10px] font-semibold text-amber-200">
              {selectedProject.badge[lang]}
            </span>

            <h3 className="font-display mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              {selectedProject.title[lang]}
            </h3>
            <p className="mt-1 text-sm font-medium text-rose-300">{selectedProject.subtitle[lang]}</p>

            <div className="mt-5">
              <ProjectVisual id={selectedProject.id} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {selectedProject.description[lang]}
            </p>

            <div className="mt-5 rounded-2xl border border-amber-400/20 bg-white/[0.03] p-4">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-amber-300">
                {t.projects.highlightsLabel}
              </div>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                {selectedProject.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-5 py-2.5 text-xs font-bold text-[#07080D] transition hover:brightness-110"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t.projects.liveBtn}
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-amber-400/50"
                >
                  <Github className="h-3.5 w-3.5" />
                  {t.projects.codeBtn}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
