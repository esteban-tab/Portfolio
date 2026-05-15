const AVATAR = "https://5d90fc92-a687-4e00-9328-4ae6eda80871-00-2c2fvq971ph1g.riker.replit.dev/avatar.jpg";

export function HeroSplit() {
  return (
    <div className="min-h-screen bg-[#080c0b] text-white flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-12 py-5 border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <img src={AVATAR} className="w-7 h-7 rounded-full object-cover object-top border border-white/20" />
          <span className="font-bold text-sm tracking-tight">ER.</span>
        </div>
        <div className="flex gap-8 text-[11px] font-medium tracking-widest uppercase text-white/40">
          {["About","Expertise","Work","Experience"].map(l => <a key={l} className="hover:text-white transition-colors cursor-pointer">{l}</a>)}
        </div>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/40 text-xs">☀</div>
      </nav>

      {/* Hero — Two-column split */}
      <div className="flex-1 flex items-center px-12 max-w-7xl mx-auto w-full gap-16" style={{ minHeight: "calc(100vh - 60px)" }}>

        {/* Left — Content */}
        <div className="flex-1 max-w-xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/5 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="text-[#22c55e] font-mono text-[10px] tracking-[0.18em] uppercase">Available · Los Angeles</span>
          </div>

          {/* Primary role */}
          <h1 className="font-black leading-[1.02] tracking-tight mb-3" style={{ fontSize: "clamp(2.4rem, 4vw, 3.4rem)" }}>
            UI/UX &<br />Brand Designer
          </h1>

          {/* Sub specialty */}
          <p className="text-[#22c55e] font-bold mb-5" style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}>
            No-Code Platform Specialist
          </p>

          {/* Name */}
          <p className="text-white/60 text-base font-medium tracking-wide mb-9">
            Esteban Restrepo Tabares &nbsp;·&nbsp; 12 Years
          </p>

          {/* Value prop */}
          <p className="text-white/55 text-[15px] leading-[1.7] max-w-sm mb-10 border-l-2 border-[#22c55e]/40 pl-4">
            Design systems that convert. No-code solutions that scale. From Figma to production without translation loss.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-10 pt-8 border-t border-white/10">
            {[{ n:"12", l:"Years" }, { n:"36+", l:"Projects" }, { n:"5", l:"Companies" }].map(s => (
              <div key={s.l}>
                <div className="text-2xl font-black tabular-nums">{s.n}</div>
                <div className="text-white/35 font-mono text-[10px] uppercase tracking-[0.15em] mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Photo */}
        <div className="hidden lg:flex flex-col items-end gap-0 relative flex-shrink-0">
          <div className="relative">
            {/* Ambient glow */}
            <div className="absolute inset-0 rounded-2xl blur-3xl scale-110 opacity-20" style={{ background: "radial-gradient(circle, #22c55e 0%, transparent 70%)" }} />
            {/* Photo */}
            <div className="relative overflow-hidden rounded-2xl" style={{ width: 300, height: 380 }}>
              <img src={AVATAR} alt="Esteban Restrepo" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,12,11,0.3) 0%, transparent 60%)" }} />
            </div>
            {/* Accent frame offset */}
            <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-[#22c55e]/20 -z-10" />
            {/* Dot accent */}
            <div className="absolute -top-2 -right-2 w-3.5 h-3.5 rounded-full bg-[#22c55e]" />
            {/* Floating tag */}
            <div className="absolute -left-8 bottom-10 bg-[#0f1a14] border border-[#22c55e]/25 rounded-xl px-4 py-3 shadow-xl">
              <div className="text-[10px] text-[#22c55e] font-mono tracking-wider uppercase mb-1">Figma → Production</div>
              <div className="text-white font-bold text-sm">Zero translation loss</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="px-12 pb-6 text-[10px] font-mono tracking-[0.2em] uppercase text-white/25">
        Scroll ↓
      </div>
    </div>
  );
}
