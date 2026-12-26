import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import {
  COPY,
  DISCIPLINES,
  MARQUEE_BOTTOM,
  MARQUEE_TOP,
  PROFILE,
  PROJECTS,
  type Lang,
  type ProjectCategory,
} from './data/portfolioData'

const DISCIPLINE_ACCENTS = ['#8B5CF6', '#EC4899', '#2DD4BF', '#38BDF8']

export default function App() {
  const [lang, setLang] = useState<Lang>('tr')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>('kodatlas')
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0)
  const [activeSection, setActiveSection] = useState<string>('top')
  const [scrollPct, setScrollPct] = useState<number>(0)
  const [scrolled, setScrolled] = useState(false)
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const t = COPY[lang]

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const activeJourney = t.experience.items[activeJourneyIdx] ?? t.experience.items[0]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, Math.round((y / max) * 100))) : 0)

      const sections = ['contact', 'experience', 'projects', 'skills', 'about', 'top']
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
  }, [activeCategory, activeJourneyIdx, lang])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const navLinks = [
    { id: 'about', num: '01', label: t.nav.about },
    { id: 'skills', num: '02', label: t.nav.skills },
    { id: 'projects', num: '03', label: t.nav.projects },
    { id: 'experience', num: '04', label: t.nav.experience },
    { id: 'contact', num: '05', label: t.nav.contact },
  ]

  // Dark glass bottom-right gradient progress ring
  const r = 23
  const circ = 2 * Math.PI * r
  const dashOffset = circ - (scrollPct / 100) * circ

  return (
    <div className="relative min-h-screen bg-[#09090D] text-[#F4F4F6]">
      {/* TOP SUBTLE HAIRLINE PROGRESS BAR */}
      <div className="fixed top-0 right-0 left-0 z-[60] h-[2px] bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#2DD4BF] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* FLOATING 3-ISLAND GLASS NAVBAR */}
      <header
        className={`fixed top-4 right-0 left-0 z-50 px-4 transition-all duration-300 sm:px-8 ${
          scrolled ? 'top-3' : 'top-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          {/* Island 1: Brand Pill */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-full border border-white/12 bg-[#111118]/85 py-2 pr-4 pl-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:border-[#8B5CF6]/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] font-mono text-xs font-extrabold text-white shadow-inner transition group-hover:rotate-6">
              AK
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white">
              Aliye<span className="text-[#2DD4BF]">.</span>
            </span>
          </a>

          {/* Island 2: Center Floating Glass Navigation Capsule */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/12 bg-[#111118]/85 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:flex">
            {navLinks.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-[#8B5CF6]/90 to-[#EC4899]/90 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                      : 'text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Island 3: Right Actions Pill */}
          <div className="hidden items-center gap-2 rounded-full border border-white/12 bg-[#111118]/85 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:flex">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-[#E4E4E7] transition hover:bg-white/[0.07] hover:text-[#2DD4BF]"
            >
              <Globe className="h-3.5 w-3.5 text-[#2DD4BF]" />
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <a
              href="/cv/Aliye_Kucukcirik_CV.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#09090D] transition hover:bg-[#2DD4BF]"
            >
              <FileText className="h-3.5 w-3.5" />
              CV
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#111118]/90 p-1.5 backdrop-blur-xl lg:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-white"
            >
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/15 bg-[#121218]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/cv/Aliye_Kucukcirik_CV.html"
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-4 py-2.5 text-center text-xs font-bold text-white"
              >
                {t.hero.btnCv}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* DARK GLASS GRADIENT BACK-TO-TOP PROGRESS RING */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yukarı Çık"
        className={`group fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#121218]/90 text-white shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-[#8B5CF6] sm:right-7 sm:bottom-7 ${
          scrollPct > 5 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" width="56" height="56" viewBox="0 0 56 56">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#2DD4BF" />
            </linearGradient>
          </defs>
          <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
          <circle
            cx="28"
            cy="28"
            r={r}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.12s linear' }}
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4 text-white transition-transform group-hover:-translate-y-0.5" />
      </button>

      {/* BOLD EDITORIAL HERO SECTION */}
      <section
        id="top"
        className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden pt-32 pb-20"
      >
        {/* Ambient Electric Violet & Orchid Aura */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-24 right-[-8%] h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/20 blur-[140px]" />
          <div className="absolute bottom-[8%] left-[-10%] h-[360px] w-[360px] rounded-full bg-[#EC4899]/14 blur-[130px]" />
          <div className="absolute top-[42%] right-[22%] h-[220px] w-[220px] rounded-full bg-[#2DD4BF]/12 blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-9">
              {/* Availability Badge */}
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
                <span className="pulse-mint h-2 w-2 rounded-full bg-[#2DD4BF]" />
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#D4D4D8]">
                  {t.hero.status}
                </span>
              </div>

              {/* Oversized Editorial Headline */}
              <h1
                className="font-display font-extrabold tracking-[-0.045em] text-white"
                style={{ fontSize: 'clamp(52px, 10vw, 128px)', lineHeight: 0.94 }}
              >
                Aliye
                <br />
                <span className="bg-gradient-to-r from-white via-[#E9D5FF] to-[#FBCFE8] bg-clip-text text-transparent">
                  Küçükcırık
                </span>
              </h1>

              {/* High-Contrast Role Subheading */}
              <p
                className="font-display mt-5 font-bold tracking-[-0.02em] text-[#2DD4BF]"
                style={{ fontSize: 'clamp(22px, 3vw, 36px)', lineHeight: 1.15 }}
              >
                {t.hero.role}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
                {t.hero.bio}
              </p>

              {/* Bold Pill CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  {t.hero.btnProjects}
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </a>

                <a
                  href="/cv/Aliye_Kucukcirik_CV.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
                >
                  <FileText className="h-4 w-4 text-[#2DD4BF]" />
                  {t.hero.btnCv}
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-sm font-medium text-[#A1A1AA] transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Rotating Circular Editorial Scroll Stamp */}
            <div className="hidden justify-end lg:col-span-3 lg:flex">
              <a
                href="#about"
                aria-label="Aşağı Kaydır"
                className="group relative flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] backdrop-blur-md transition duration-300 hover:border-[#8B5CF6]"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="animate-spin-slow h-32 w-32"
                >
                  <defs>
                    <path
                      id="circleStamp"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="#A1A1AA"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="3.2"
                  >
                    <textPath href="#circleStamp">
                      FRONT-END • UI/UX • FLUTTER • 2026 •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-white transition-transform duration-300 group-hover:scale-110">
                  <ArrowDown className="h-5 w-5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ORIGINAL STRAIGHT HORIZONTAL DOUBLE-ROW KINETIC TICKER (OUTLINED + PILL STRIP) */}
      <div className="ticker-wrap relative z-10 overflow-hidden border-y border-white/10 bg-[#0E0E14]/90 py-6 select-none">
        {/* Top Row: Large Outlined Interactive Display Typography */}
        <div className="ticker-left items-center">
          {[...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP].map((word, idx) => (
            <span
              key={`top-${idx}`}
              className="font-display text-stroke-editorial mx-7 text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              {word}
              <span className="ml-14 text-2xl text-[#8B5CF6]" style={{ WebkitTextStroke: '0px' }}>
                /
              </span>
            </span>
          ))}
        </div>

        {/* Bottom Row: Counter-Scrolling Subtle Neon Pill Strip */}
        <div className="ticker-right mt-4 items-center">
          {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map(
            (word, idx) => (
              <span
                key={`bot-${idx}`}
                className="mx-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#C4C4CC]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: DISCIPLINE_ACCENTS[idx % DISCIPLINE_ACCENTS.length] }}
                />
                {word}
              </span>
            ),
          )}
        </div>
      </div>

      {/* 01 · ABOUT SECTION */}
      <section id="about" className="reveal mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#8B5CF6] bg-[#8B5CF6]/10 px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#C4B5FD]">
            {t.about.kicker}
          </span>
          <span className="font-mono text-xs tracking-[0.14em] text-[#71717A]">
            {t.about.subKicker}
          </span>
        </div>

        <h2
          className="font-display mt-7 max-w-4xl font-extrabold tracking-[-0.035em] text-white"
          style={{ fontSize: 'clamp(32px, 5vw, 60px)', lineHeight: 1.05 }}
        >
          {t.about.headline}
        </h2>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
          {t.about.body}
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.about.pillars.map((pillar, idx) => (
            <div
              key={pillar.num}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121218] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <div
                className="absolute top-0 right-0 left-0 h-[2px] opacity-60 transition group-hover:opacity-100"
                style={{ backgroundColor: DISCIPLINE_ACCENTS[idx] }}
              />
              <span
                className="font-mono text-xs font-bold tracking-[0.16em]"
                style={{ color: DISCIPLINE_ACCENTS[idx] }}
              >
                {pillar.num}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 · EXPERTISE — 2x2 EDITORIAL SPOTLIGHT GRID */}
      <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="reveal">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#EC4899] bg-[#EC4899]/10 px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#F9A8D4]">
              {t.skills.kicker}
            </span>
            <span className="font-mono text-xs tracking-[0.14em] text-[#71717A]">
              {t.skills.subKicker}
            </span>
          </div>

          <h2
            className="font-display mt-6 font-extrabold tracking-[-0.035em] text-white"
            style={{ fontSize: 'clamp(32px, 4.8vw, 56px)', lineHeight: 1.05 }}
          >
            {t.skills.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {DISCIPLINES.map((disc, idx) => {
            const accent = DISCIPLINE_ACCENTS[idx]
            return (
              <div
                key={disc.num}
                className="reveal group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#121218] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-8"
              >
                <div
                  className="absolute top-0 right-0 left-0 h-[3px]"
                  style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
                />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-[0.16em]" style={{ color: accent }}>
                    {disc.num}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#71717A]">
                    {disc.subtitle[lang]}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                  {disc.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B4B4BE]">{disc.summary[lang]}</p>

                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {disc.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-white/25 hover:bg-white/[0.06]"
                    >
                      <div className="text-xs font-bold text-white">{tool.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#8E8E98]">
                        {tool.role[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 03 · PROJECTS — BOLD EDITORIAL 2-COLUMN SHOWCASE */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#2DD4BF] bg-[#2DD4BF]/10 px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#5EEAD4]">
                {t.projects.kicker}
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-[#71717A]">
                {t.projects.subKicker}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <h2
                className="font-display font-extrabold tracking-[-0.04em] text-white"
                style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.95 }}
              >
                {t.projects.title}
              </h2>
              <span className="font-mono mt-1 text-lg font-bold text-[#EC4899]">
                (0{filteredProjects.length})
              </span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'web', 'mobile', '3d-ui'] as ProjectCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white'
                    : 'border border-white/12 bg-white/[0.03] text-[#B4B4BE] hover:border-white/35 hover:text-white'
                }`}
              >
                {t.projects.filters[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Expandable 2-Column Showcase Grid */}
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const accent = DISCIPLINE_ACCENTS[idx % DISCIPLINE_ACCENTS.length]
            const isExpanded = expandedProjectId === project.id
            return (
              <article
                key={project.id}
                onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                className="reveal group relative cursor-pointer overflow-hidden rounded-[28px] border bg-[#121218] p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8"
                style={{
                  borderColor: isExpanded ? accent : 'rgba(255,255,255,0.1)',
                  boxShadow: isExpanded ? `0 20px 55px -18px ${accent}45` : 'none',
                }}
              >
                {/* Top animated accent ribbon */}
                <div
                  className="absolute top-0 right-0 left-0 h-[3px] transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${accent}, transparent)`,
                    opacity: isExpanded ? 1 : 0.4,
                  }}
                />

                {/* Corner radial spotlight glow */}
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full blur-3xl transition duration-500"
                  style={{
                    backgroundColor: accent,
                    opacity: isExpanded ? 0.22 : 0.06,
                  }}
                />

                {/* Card Header (Always Visible) */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold" style={{ color: accent }}>
                        {project.num}
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider transition"
                        style={{
                          borderColor: isExpanded ? accent : 'rgba(255,255,255,0.14)',
                          color: isExpanded ? accent : '#E4E4E7',
                          backgroundColor: isExpanded ? `${accent}18` : 'rgba(255,255,255,0.03)',
                        }}
                      >
                        {project.badge[lang]}
                      </span>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold text-white transition group-hover:border-white/35"
                    >
                      <span>{isExpanded ? (lang === 'tr' ? 'Kapat' : 'Close') : (lang === 'tr' ? 'İncele' : 'Explore')}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-1 font-mono text-xs" style={{ color: accent }}>
                    {project.subtitle[lang]}
                  </p>

                  {/* Compact Tech Preview Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, isExpanded ? project.tech.length : 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-black/35 px-3 py-1 font-mono text-[11px] text-[#D4D4D8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Smooth Expanding Drawer Inside Card */}
                <div className={`card-drawer relative z-10 ${isExpanded ? 'is-open' : ''}`}>
                  <div className="card-drawer-inner">
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="text-sm leading-relaxed text-[#D4D4D8]">
                        {project.description[lang]}
                      </p>

                      <div
                        className="mt-4 rounded-2xl bg-white/[0.03] p-4"
                        style={{ borderLeft: `3px solid ${accent}` }}
                      >
                        <div
                          className="font-mono text-[10px] font-bold tracking-[0.14em]"
                          style={{ color: accent }}
                        >
                          {t.projects.highlightsLabel}
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-[#B4B4BE]">
                          {project.highlights[lang].map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: accent }}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className="mt-5 flex flex-wrap items-center gap-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#09090D] transition hover:brightness-110"
                            style={{ backgroundColor: accent }}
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-white hover:bg-white/10"
                          >
                            <Github className="h-3.5 w-3.5" />
                            {t.projects.codeBtn}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[11px] text-[#71717A]">
                            {t.projects.privateBadge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* 04 · INTERACTIVE JOURNEY STEPPER + BTK CERTIFICATES */}
      <section
        id="experience"
        className="relative scroll-mt-24 py-24"
        style={{
          background:
            'radial-gradient(circle at 85% 20%, rgba(139,92,246,0.09), transparent 45%), radial-gradient(circle at 15% 80%, rgba(236,72,153,0.07), transparent 45%)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#8B5CF6] bg-[#8B5CF6]/10 px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#C4B5FD]">
                  {t.experience.kicker}
                </span>
                <span className="font-mono text-xs tracking-[0.14em] text-[#71717A]">
                  {t.experience.subKicker}
                </span>
              </div>

              <h2
                className="font-display mt-5 font-extrabold tracking-[-0.035em] text-white"
                style={{ fontSize: 'clamp(32px, 4.8vw, 56px)', lineHeight: 1.05 }}
              >
                {t.experience.title}
              </h2>
            </div>

            {/* Interactive Step Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {t.experience.items.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold transition ${
                    activeJourneyIdx === idx
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white'
                      : 'border border-white/12 bg-white/[0.03] text-[#B4B4BE] hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span>{item.num}</span>
                  <span>{item.tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Wide Interactive Spotlight Card */}
          <div className="reveal relative mt-10 overflow-hidden rounded-[32px] border border-white/12 bg-[#121218]/95 p-8 sm:p-12">
            <span className="watermark-editorial pointer-events-none absolute -top-4 right-6 text-[140px] sm:text-[180px]">
              {activeJourney.num}
            </span>

            <div className="relative z-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#8B5CF6]/15 px-3 py-1 font-mono text-xs font-semibold text-[#C4B5FD]">
                  {activeJourney.tag}
                </span>
                <span className="font-mono text-xs text-[#8E8E98]">{activeJourney.period}</span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-extrabold text-white sm:text-4xl">
                {activeJourney.title}
              </h3>
              <p className="mt-1.5 text-base font-semibold text-[#2DD4BF]">{activeJourney.org}</p>
              <p className="mt-5 text-base leading-relaxed text-[#C4C4CC] sm:text-lg">
                {activeJourney.desc}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {activeJourney.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Step Progress Bar */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {t.experience.items.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className="group text-left"
                >
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] transition-all duration-300"
                      style={{ width: activeJourneyIdx === idx ? '100%' : '0%' }}
                    />
                  </div>
                  <div
                    className={`mt-2 font-mono text-[11px] transition ${
                      activeJourneyIdx === idx ? 'text-white' : 'text-[#71717A] group-hover:text-[#A1A1AA]'
                    }`}
                  >
                    {item.num} · {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* BTK Certificates Strip */}
          <div className="reveal mt-6 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-[#121218]/90 px-6 py-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#2DD4BF]" />
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-white">
                {t.experience.certsTitle}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {t.experience.certs.map((cert) => (
                <span
                  key={cert}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#E4E4E7]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 · EDITORIAL CONTACT SECTION */}
      <section
        id="contact"
        className="relative flex min-h-[70svh] flex-col justify-center scroll-mt-20 py-24"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.11), transparent 55%)',
        }}
      >
        <div className="reveal mx-auto w-full max-w-5xl px-5 text-center sm:px-10">
          <span className="inline-block rounded-full border border-[#EC4899] bg-[#EC4899]/10 px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#F9A8D4]">
            {t.contact.kicker}
          </span>

          <h2
            className="font-display mt-7 font-extrabold tracking-[-0.04em] text-white"
            style={{ fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.02 }}
          >
            {t.contact.headline1}
            <br />
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#2DD4BF] bg-clip-text text-transparent">
              {t.contact.headline2}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {t.contact.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgba(139,92,246,0.3)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              {t.contact.sendMail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-6 py-3.5 font-mono text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
            >
              {copied ? <Check className="h-4 w-4 text-[#2DD4BF]" /> : <Copy className="h-4 w-4" />}
              {copied ? t.contact.copied : PROFILE.email}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#8B5CF6]"
            >
              <Linkedin className="h-4 w-4 text-[#C4B5FD]" />
              LinkedIn
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#EC4899]"
            >
              <Github className="h-4 w-4 text-[#F9A8D4]" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* CLEAN ULTRA-MINIMAL FOOTER */}
      <footer className="border-t border-white/10 px-5 py-7 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-[#71717A] sm:flex-row">
          <span className="font-mono">© {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="font-mono">{t.contact.footerRight}</span>
        </div>
      </footer>
    </div>
  )
}
