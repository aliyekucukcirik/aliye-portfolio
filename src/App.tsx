import { useEffect, useRef, useState } from 'react'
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
  Linkedin,
  Mail,
  Menu,
  Plus,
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

export default function App() {
  const [lang, setLang] = useState<Lang>('tr')
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [openProjectId, setOpenProjectId] = useState<string | null>('kodatlas')
  const [activeSection, setActiveSection] = useState<string>('top')
  const [scrollPct, setScrollPct] = useState<number>(0)
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [ringHovered, setRingHovered] = useState(false)

  const cursorRef = useRef<HTMLDivElement | null>(null)
  const t = COPY[lang]

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  // Scroll percentage + active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement
      const maxScroll = doc.scrollHeight - window.innerHeight
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))) : 0
      setScrollPct(pct)

      const sections = ['contact', 'experience', 'projects', 'skills', 'about', 'top']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.38) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // IntersectionObserver for smooth scroll reveals
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [activeCategory, lang])

  // Custom magnetic difference cursor on desktop fine-pointer devices
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer || !cursorRef.current) return

    document.body.classList.add('custom-cursor-active')
    const cursor = cursorRef.current

    const onMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`
      cursor.style.top = `${e.clientY}px`
      cursor.style.opacity = '1'
      const target = e.target as HTMLElement | null
      const isInteractive = Boolean(target?.closest('a, button, [role="button"]'))
      cursor.classList.toggle('is-expanded', isInteractive)
    }

    const onLeave = () => {
      cursor.style.opacity = '0'
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // SVG progress ring geometry
  const ringRadius = 24
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference - (scrollPct / 100) * ringCircumference

  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <div className="relative min-h-screen bg-[#0B0B0F] text-[#F5F3EE]">
      {/* Custom Difference Cursor (desktop only) */}
      <div ref={cursorRef} className="custom-cursor opacity-0" aria-hidden="true" />

      {/* EDGE-TO-EDGE EDITORIAL FLOATING NAVBAR */}
      <header
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-5 py-5 sm:px-10"
        style={{
          background: 'linear-gradient(180deg, rgba(11,11,15,0.92) 50%, rgba(11,11,15,0) 100%)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Bespoke Circular Orbital Monogram Logo */}
          <a
            href="#top"
            className="pointer-events-auto group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0F]/80 backdrop-blur-md transition duration-300 hover:scale-105 hover:border-[#22D3EE]"
            aria-label="Aliye Küçükcırık Home"
          >
            <svg
              className="animate-spin-slow pointer-events-none absolute -inset-1.5 h-[60px] w-[60px] opacity-0 transition duration-500 group-hover:opacity-100"
              viewBox="0 0 60 60"
              fill="none"
            >
              <circle
                cx="30"
                cy="30"
                r="28"
                stroke="#22D3EE"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
            </svg>
            <span className="font-display text-base font-extrabold tracking-tighter text-white">
              ak<span className="text-[#22D3EE]">.</span>
            </span>
          </a>

          {/* Right Pill Navigation */}
          <nav className="pointer-events-auto hidden items-center gap-1.5 md:flex">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 ${
                    isActive
                      ? 'border border-white/90 bg-white/10 text-white'
                      : 'border border-transparent text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}

            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs font-semibold text-[#F5F3EE] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
              aria-label="Toggle Language"
            >
              <Globe className="h-3.5 w-3.5 text-[#22D3EE]" />
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="pointer-events-auto flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="rounded-full border border-white/20 bg-[#131319]/90 px-3 py-1.5 font-mono text-xs text-white"
            >
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#131319]/90 text-white"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mx-auto mt-3 max-w-7xl rounded-3xl border border-white/15 bg-[#131319]/95 p-5 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-base font-medium text-[#F5F3EE] transition hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* BOTTOM-RIGHT CIRCULAR SVG SCROLL PROGRESS RING + BACK TO TOP */}
      <button
        type="button"
        onClick={scrollToTop}
        onMouseEnter={() => setRingHovered(true)}
        onMouseLeave={() => setRingHovered(false)}
        aria-label="Yukarı Çık"
        className={`fixed right-5 bottom-5 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#F5F3EE] text-[#0B0B0F] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition duration-300 hover:scale-110 sm:right-7 sm:bottom-7 ${
          scrollPct > 3 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" width="60" height="60" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r={ringRadius}
            fill="none"
            stroke="rgba(11,11,15,0.16)"
            strokeWidth="3"
          />
          <circle
            cx="30"
            cy="30"
            r={ringRadius}
            fill="none"
            stroke="#0B0B0F"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            style={{ transition: 'stroke-dashoffset 0.12s linear' }}
          />
        </svg>
        <span className="relative z-10 flex items-center justify-center font-mono text-xs font-bold">
          {ringHovered || scrollPct >= 95 ? <ArrowUp className="h-4 w-4 stroke-[2.5]" /> : `${scrollPct}`}
        </span>
      </button>

      {/* HERO SECTION */}
      <section
        id="top"
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-44 sm:pt-32 sm:pb-52"
      >
        {/* Decorative Ambient Geometric Orbs on Right */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-[12%] right-[-6%] h-[420px] w-[420px] rounded-full bg-[#A78BFA]/20 blur-[110px]" />
          <div className="animate-float absolute top-[46%] right-[12%] h-[160px] w-[160px] rounded-full bg-[#FB7185]/22 blur-[60px]" />
          <div className="animate-float absolute top-[22%] right-[16%] hidden h-20 w-20 rounded-full border-2 border-[#22D3EE]/80 lg:block" />
          <div className="animate-spin-slow absolute top-[16%] right-[8%] hidden h-56 w-56 rounded-full border border-dashed border-white/10 lg:block" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-10">
          {/* Pulsing Availability Pill */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#D4D4D8] uppercase">
              {t.hero.status}
            </span>
          </div>

          {/* Oversized Editorial Name */}
          <h1
            className="font-display font-extrabold tracking-[-0.045em] text-white"
            style={{ fontSize: 'clamp(50px, 10.5vw, 134px)', lineHeight: 0.94 }}
          >
            Aliye
            <br />
            Küçükcırık
          </h1>

          {/* Signature Cyan Role Line */}
          <p
            className="font-display mt-5 font-bold tracking-[-0.025em] text-[#22D3EE]"
            style={{ fontSize: 'clamp(22px, 3.2vw, 38px)', lineHeight: 1.15 }}
          >
            {t.hero.role}
          </p>

          {/* Concise Editorial Bio */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#C7C5BF] sm:text-lg">
            {t.hero.bio}
          </p>

          {/* 3-Tier Pill CTA Hierarchy */}
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE] px-7 py-3.5 text-sm font-bold text-[#0B0B0F] shadow-[0_0_32px_rgba(34,211,238,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#67E8F9]"
            >
              {t.hero.btnProjects}
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </a>

            <a
              href="/cv/Aliye_Kucukcirik_CV.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-[#22D3EE]" />
              {t.hero.btnCv}
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-sm font-medium text-[#A1A1AA] transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
              {t.hero.btnGithub}
            </a>
          </div>
        </div>

        {/* CROSSED DIAGONAL KINETIC MARQUEE RIBBONS */}
        <div
          className="pointer-events-none absolute right-[-5%] bottom-8 left-[-5%] z-20 select-none sm:bottom-12"
          aria-hidden="true"
        >
          {/* Lower Dark Ribbon */}
          <div className="rotate-[1.6deg] border-y border-white/10 bg-[#171622] py-3.5">
            <div className="marquee-track-right">
              {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map(
                (label, idx) => (
                  <span
                    key={`b-${idx}`}
                    className="font-mono mx-6 text-xs font-semibold tracking-[0.18em] text-[#C7C5BF]"
                  >
                    {label} <span className="ml-6 text-[#A78BFA]">✦</span>
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Upper Luminous Cyan Ribbon */}
          <div className="-mt-6 -rotate-[2.2deg] bg-[#22D3EE] py-3.5 shadow-[0_12px_40px_rgba(34,211,238,0.2)]">
            <div className="marquee-track-left">
              {[...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP, ...MARQUEE_TOP].map((label, idx) => (
                <span
                  key={`t-${idx}`}
                  className="font-display mx-6 text-sm font-extrabold tracking-[0.08em] text-[#0B0B0F] sm:text-base"
                >
                  {label} <span className="ml-6 opacity-45">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 01 · ABOUT SECTION */}
      <section id="about" className="reveal mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#22D3EE] px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#22D3EE]">
            {t.about.kicker}
          </span>
          <span className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
            {t.about.subKicker}
          </span>
        </div>

        <h2
          className="font-display mt-7 max-w-4xl font-extrabold tracking-[-0.035em] text-white"
          style={{ fontSize: 'clamp(32px, 5vw, 62px)', lineHeight: 1.04 }}
        >
          {t.about.headline}
        </h2>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#C7C5BF] sm:text-lg">
          {t.about.body}
        </p>

        {/* 3-Column Bento Craft Pillars */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.about.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="group rounded-3xl border border-white/10 bg-[#131319] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#22D3EE]/70"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#22D3EE]">
                {pillar.num}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 · STICKY-STACKING DISCIPLINE CARDS */}
      <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="reveal">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#A78BFA] px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#A78BFA]">
              {t.skills.kicker}
            </span>
            <span className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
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

        <div className="mt-12 space-y-6">
          {DISCIPLINES.map((disc, idx) => (
            <div
              key={disc.num}
              className="sticky rounded-[28px] border border-white/12 bg-[#13131A]/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10"
              style={{
                top: `${88 + idx * 20}px`,
                borderLeft: `5px solid ${disc.accentColor}`,
              }}
            >
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left Column */}
                <div className="lg:col-span-5">
                  <span
                    className="font-mono text-xs font-semibold tracking-[0.16em]"
                    style={{ color: disc.accentColor }}
                  >
                    {disc.num}
                  </span>
                  <h3 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                    {disc.title[lang]}
                  </h3>
                  <p className="font-mono mt-2 text-xs tracking-[0.14em] text-[#A1A1AA]">
                    {disc.subtitle[lang]}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-[#C7C5BF] sm:text-base">
                    {disc.summary[lang]}
                  </p>
                </div>

                {/* Right Column: Structured Tech Grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                  {disc.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition duration-200 hover:border-white/25 hover:bg-white/[0.06]"
                    >
                      <span
                        className="mb-3 h-2 w-2 rounded-full"
                        style={{ backgroundColor: disc.accentColor }}
                      />
                      <div>
                        <div className="text-sm font-bold text-white">{tool.name}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#A1A1AA]">
                          {tool.role[lang]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · INTERACTIVE COLOR-CODED NUMBERED PROJECT ACCORDION */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-10">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#FB7185] px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#FB7185]">
                {t.projects.kicker}
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
                {t.projects.subKicker}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <h2
                className="font-display font-extrabold tracking-[-0.04em] text-white"
                style={{ fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 0.95 }}
              >
                {t.projects.title}
              </h2>
              <span className="font-mono mt-1 text-lg font-bold text-[#22D3EE]">
                (0{filteredProjects.length})
              </span>
            </div>
            <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">{t.projects.hint}</p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'web', 'mobile', '3d-ui'] as ProjectCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat)
                  const next = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat)
                  setOpenProjectId(next[0]?.id ?? null)
                }}
                className={`rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition ${
                  activeCategory === cat
                    ? 'bg-[#22D3EE] text-[#0B0B0F]'
                    : 'border border-white/15 bg-white/[0.03] text-[#C7C5BF] hover:border-white/40 hover:text-white'
                }`}
              >
                {t.projects.filters[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Numbered Accordion Rows */}
        <div className="mt-10 space-y-4">
          {filteredProjects.map((project) => {
            const isOpen = openProjectId === project.id
            return (
              <div
                key={project.id}
                className="rounded-[24px] border bg-[#131319]/90 transition duration-300"
                style={{
                  borderColor: isOpen ? project.accentColor : 'rgba(255,255,255,0.1)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenProjectId(isOpen ? null : project.id)}
                  className="group flex w-full flex-col gap-3 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span
                      className="font-mono text-sm font-bold tracking-[0.14em] transition"
                      style={{ color: isOpen ? project.accentColor : '#71717A' }}
                    >
                      {project.num}
                    </span>
                    <div className="transition-transform duration-300 group-hover:translate-x-2.5">
                      <h3
                        className="font-display font-extrabold tracking-[-0.03em] transition"
                        style={{
                          fontSize: 'clamp(24px, 3.6vw, 44px)',
                          lineHeight: 1.05,
                          color: isOpen ? project.accentColor : '#FFFFFF',
                        }}
                      >
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{project.subtitle[lang]}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span
                      className="rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em]"
                      style={{
                        borderColor: isOpen ? project.accentColor : 'rgba(255,255,255,0.15)',
                        color: isOpen ? project.accentColor : '#D4D4D8',
                      }}
                    >
                      {project.badge[lang]}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-white text-[#0B0B0F]' : 'text-white'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Accordion Expandable Body */}
                <div className={`accordion-body ${isOpen ? 'is-open' : ''}`}>
                  <div className="accordion-inner">
                    <div className="border-t border-white/10 px-6 pt-6 pb-8 sm:px-8">
                      <div className="grid gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <p className="text-base leading-relaxed text-[#E4E4E7]">
                            {project.description[lang]}
                          </p>

                          {/* Architecture Callout Box */}
                          <div
                            className="mt-5 rounded-2xl bg-white/[0.03] p-5"
                            style={{ borderLeft: `3px solid ${project.accentColor}` }}
                          >
                            <div
                              className="font-mono text-[11px] font-semibold tracking-[0.14em]"
                              style={{ color: project.accentColor }}
                            >
                              {t.projects.highlightsLabel}
                            </div>
                            <ul className="mt-3 space-y-2 text-sm text-[#C7C5BF]">
                              {project.highlights[lang].map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: project.accentColor }}
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                          <div>
                            <div className="flex flex-wrap gap-2">
                              {project.tech.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-white/12 bg-black/40 px-3.5 py-1.5 font-mono text-xs text-[#E4E4E7]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#0B0B0F] transition hover:brightness-110"
                                style={{ backgroundColor: project.accentColor }}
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
                                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-white hover:bg-white/12"
                              >
                                <Github className="h-3.5 w-3.5" />
                                {t.projects.codeBtn}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 font-mono text-xs text-[#71717A]">
                                {t.projects.privateBadge}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 04 · JOURNEY & EXPERIENCE (WATERMARK EDITORIAL CARDS + COMPACT CERTS BAR) */}
      <section
        id="experience"
        className="relative scroll-mt-24 py-24"
        style={{
          background:
            'radial-gradient(circle at 88% 15%, rgba(167,139,250,0.08), transparent 40%), radial-gradient(circle at 12% 85%, rgba(34,211,238,0.06), transparent 40%)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#34D399] px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#34D399]">
                {t.experience.kicker}
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-[#A1A1AA]">
                {t.experience.subKicker}
              </span>
            </div>

            <h2
              className="font-display mt-6 font-extrabold tracking-[-0.035em] text-white"
              style={{ fontSize: 'clamp(32px, 4.8vw, 56px)', lineHeight: 1.05 }}
            >
              {t.experience.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {t.experience.items.map((item) => (
              <div
                key={item.num}
                className="reveal relative overflow-hidden rounded-[28px] border border-white/12 bg-[#13131A]/90 p-7 transition duration-300 hover:-translate-y-1 hover:border-white/30"
              >
                {/* Giant Outlined Watermark Number */}
                <span className="watermark-num pointer-events-none absolute -top-2 right-4 text-[108px]">
                  {item.num}
                </span>

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold tracking-[0.14em]"
                        style={{ color: item.accentColor }}
                      >
                        {item.tag}
                      </span>
                      <span className="font-mono text-[11px] text-[#A1A1AA]">{item.period}</span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#22D3EE]">{item.org}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#C7C5BF]">{item.desc}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#E4E4E7]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Horizontal BTK Certificates Strip */}
          <div className="reveal mt-6 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-[#13131A]/80 px-6 py-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#22D3EE]" />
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
        className="relative flex min-h-[72svh] flex-col justify-center scroll-mt-20 py-24"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(34,211,238,0.08), transparent 55%)',
        }}
      >
        <div className="reveal mx-auto w-full max-w-5xl px-5 text-center sm:px-10">
          <span className="inline-block rounded-full border border-[#22D3EE] px-4 py-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#22D3EE]">
            {t.contact.kicker}
          </span>

          <h2
            className="font-display mt-7 font-extrabold tracking-[-0.04em] text-white"
            style={{ fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.02 }}
          >
            {t.contact.headline1}
            <br />
            <span className="text-[#22D3EE]">{t.contact.headline2}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {t.contact.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161D] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B0B0F]"
            >
              <Mail className="h-4 w-4" />
              {t.contact.sendMail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161D] px-6 py-3.5 font-mono text-xs font-semibold text-[#F5F3EE] transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B0B0F]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t.contact.copied : PROFILE.email}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161D] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B0B0F]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161D] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B0B0F]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href="/cv/Aliye_Kucukcirik_CV.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161D] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B0B0F]"
            >
              <FileText className="h-4 w-4" />
              {t.contact.cvBtn}
            </a>
          </div>
        </div>
      </section>

      {/* ULTRA-MINIMAL EDITORIAL FOOTER */}
      <footer className="border-t border-white/10 px-5 py-7 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-[#71717A] sm:flex-row">
          <span className="font-mono">© {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="font-mono">{t.contact.footerRight}</span>
        </div>
      </footer>
    </div>
  )
}
