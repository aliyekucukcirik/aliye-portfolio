interface ProjectVisualProps {
  id: string
}

export function ProjectVisual({ id }: ProjectVisualProps) {
  switch (id) {
    case 'kodatlas':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#141726] via-[#0F1220] to-[#1A1328] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/80">
            <span>kodatlas.app / interactive-graph</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">69 Kavram</span>
          </div>
          <div className="mt-3 grid grid-cols-12 gap-2.5">
            <div className="col-span-5 space-y-2 rounded-xl border border-white/10 bg-black/35 p-2.5">
              <div className="h-2 w-16 rounded bg-amber-400/60" />
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-4/5 rounded bg-white/10" />
              <div className="mt-2 flex gap-1.5">
                <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-200">React</span>
                <span className="rounded bg-rose-400/20 px-1.5 py-0.5 font-mono text-[9px] text-rose-200">SQLite</span>
              </div>
            </div>
            <div className="col-span-7 relative flex items-center justify-center rounded-xl border border-white/10 bg-black/30 p-2">
              <svg viewBox="0 0 180 86" className="h-20 w-full">
                <line x1="35" y1="43" x2="90" y2="22" stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" />
                <line x1="35" y1="43" x2="90" y2="66" stroke="rgba(251,113,133,0.45)" strokeWidth="1.5" />
                <line x1="90" y1="22" x2="148" y2="43" stroke="rgba(167,139,250,0.45)" strokeWidth="1.5" />
                <line x1="90" y1="66" x2="148" y2="43" stroke="rgba(245,158,11,0.35)" strokeWidth="1.5" />
                <circle cx="35" cy="43" r="10" fill="#F59E0B" fillOpacity="0.25" stroke="#F59E0B" />
                <circle cx="90" cy="22" r="9" fill="#FB7185" fillOpacity="0.25" stroke="#FB7185" />
                <circle cx="90" cy="66" r="9" fill="#A78BFA" fillOpacity="0.25" stroke="#A78BFA" />
                <circle cx="148" cy="43" r="11" fill="#34D399" fillOpacity="0.25" stroke="#34D399" />
              </svg>
            </div>
          </div>
        </div>
      )

    case 'lingomeet':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1B1328] via-[#111322] to-[#0E1824] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-rose-200/80">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" /> LIVE WEBRTC ROOM
            </span>
            <span>TR → EN • 9 Dil</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['Aliye (TR)', 'Alex (EN)', 'Yuki (JA)'].map((user, i) => (
              <div
                key={user}
                className="flex h-16 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2"
              >
                <div
                  className="h-5 w-5 rounded-full"
                  style={{
                    background:
                      i === 0
                        ? 'linear-gradient(135deg,#F59E0B,#FB7185)'
                        : i === 1
                          ? 'linear-gradient(135deg,#818CF8,#C084FC)'
                          : 'linear-gradient(135deg,#34D399,#38BDF8)',
                  }}
                />
                <span className="font-mono text-[9px] text-white/75">{user}</span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-amber-400/25 bg-black/45 px-3 py-1.5 text-[10px] text-amber-100">
            <span>“Live translation &amp; voice dubbing active...”</span>
            <span className="font-mono text-[9px] text-amber-300">TTS ON</span>
          </div>
        </div>
      )

    case 'yarim-kalan-yarinlar':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#12091B] via-[#090710] to-[#1D0C18] p-4">
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/20 blur-2xl" />
          <div className="pointer-events-none absolute right-8 bottom-4 h-24 w-24 rounded-full bg-rose-500/20 blur-2xl" />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-amber-200/80">
            <span>THREE.JS • WEBGL PARTICLES</span>
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-amber-200">
              LIVE DEMO
            </span>
          </div>
          <svg viewBox="0 0 240 90" className="relative z-10 mt-2 h-24 w-full">
            {[
              [80, 45, 2.5, '#F59E0B'],
              [95, 30, 2, '#FB7185'],
              [110, 42, 3, '#FDE68A'],
              [120, 50, 2.5, '#F59E0B'],
              [132, 34, 2, '#C084FC'],
              [148, 45, 2.5, '#FB7185'],
              [162, 36, 1.8, '#FDE68A'],
              [104, 62, 1.8, '#C084FC'],
              [136, 62, 2.2, '#F59E0B'],
              [65, 36, 1.5, '#FB7185'],
              [176, 52, 1.6, '#C084FC'],
            ].map(([cx, cy, r, fill], idx) => (
              <circle
                key={idx}
                cx={cx as number}
                cy={cy as number}
                r={r as number}
                fill={fill as string}
                opacity="0.9"
              />
            ))}
            <path
              d="M65,45 Q95,12 120,45 Q145,12 175,45 Q145,78 120,45 Q95,78 65,45 Z"
              fill="none"
              stroke="rgba(245,158,11,0.35)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </svg>
        </div>
      )

    case 'ferhatspor':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D1A18] via-[#0E131D] to-[#161925] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/85">
            <span>FERHAT SPOR • ANALİZ PORTALI</span>
            <span>BİLİŞİM SERGİSİ</span>
          </div>
          <div className="mt-3 grid grid-cols-12 gap-2.5">
            <div className="col-span-7 flex items-end gap-2 rounded-xl border border-white/10 bg-black/35 p-3">
              {[42, 68, 54, 88, 72, 95].map((h, idx) => (
                <div key={idx} className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500/40 to-amber-300/80" style={{ height: `${h * 0.65}px` }} />
              ))}
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-black/35 p-2.5">
              <div className="font-mono text-[9px] text-white/60">MAÇ ARŞİVİ</div>
              <div className="text-lg font-bold text-white">Bootstrap 5</div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      )

    case 'akademisyen-portfoyu':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1C1614] via-[#131217] to-[#1A151D] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-200/80">
            <span>EDITORIAL PORTFOLIO</span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-amber-200">
              LIVE DEMO
            </span>
          </div>
          <div className="mt-4 grid grid-cols-12 items-center gap-3">
            <div className="col-span-7">
              <div className="font-serif-italic text-2xl leading-tight text-amber-100">
                Mimarlık &amp; Deri Atölyesi
              </div>
              <div className="mt-2 h-1.5 w-28 rounded bg-white/20" />
              <div className="mt-1.5 h-1.5 w-20 rounded bg-white/10" />
            </div>
            <div className="col-span-5 grid grid-cols-2 gap-1.5">
              <div className="h-16 rounded-lg border border-amber-200/20 bg-amber-200/10" />
              <div className="h-16 rounded-lg border border-white/10 bg-white/5" />
            </div>
          </div>
        </div>
      )

    case 'lexiexam':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#13172B] via-[#101220] to-[#1E1428] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-indigo-300">
            <span>LEXIEXAM • YDT / YÖKDİL / YDS</span>
            <span>REST API</span>
          </div>
          <div className="mt-3 flex items-center justify-center">
            <div className="w-full max-w-[240px] rounded-2xl border border-amber-300/30 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-3.5 text-center shadow-xl">
              <div className="font-mono text-[9px] tracking-widest text-amber-300">3D FLASHCARD</div>
              <div className="mt-1 text-lg font-bold text-white">Ubiquitous</div>
              <div className="mt-0.5 text-[11px] text-white/65">her yerde bulunan • yaygın</div>
            </div>
          </div>
        </div>
      )

    case 'mama-bagisi':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F1B1D] via-[#10141F] to-[#1B1422] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-teal-300">
            <span>REACT 19 + FLUTTER</span>
            <span>HARİTA &amp; BAĞIŞ</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-black/35 p-3">
              <div className="text-xs font-bold text-white">Topluluk &amp; Harita</div>
              <div className="mt-2 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              </div>
              <div className="mt-2 text-[10px] text-white/55">16+ Responsive Ekran</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/35 p-3">
              <div className="text-xs font-bold text-amber-200">Kurumsal &amp; Admin</div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-teal-400/40" />
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
              </div>
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1C1224] via-[#12111D] to-[#20131C] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-rose-300">
            <span>MIRMIR LABİRENT • 40 SEVİYE</span>
            <span>DFS / BFS</span>
          </div>
          <div className="mt-3 grid grid-cols-6 gap-1.5 px-4">
            {[1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1].map((cell, idx) => (
              <div
                key={idx}
                className={`h-6 rounded-md border ${
                  cell
                    ? 'border-amber-400/35 bg-amber-400/15'
                    : 'border-white/5 bg-white/[0.03]'
                }`}
              />
            ))}
          </div>
        </div>
      )
  }
}
