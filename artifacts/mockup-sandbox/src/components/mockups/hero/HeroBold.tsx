const AVATAR = "https://5d90fc92-a687-4e00-9328-4ae6eda80871-00-2c2fvq971ph1g.riker.replit.dev/avatar.jpg";

export function HeroBold() {
  return (
    <div className="min-h-screen bg-[#060908] text-white flex flex-col overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav — sits above everything */}
      <nav className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-10 py-5">
        <div className="flex items-center gap-2.5">
          <img src={AVATAR} className="w-7 h-7 rounded-full object-cover object-top border border-white/25" />
          <span className="font-bold text-sm tracking-tight text-white">ER.</span>
        </div>
        <div className="flex gap-8 text-[11px] font-medium tracking-widest uppercase text-white/50">
          {["About","Expertise","Work","Experience"].map(l => <a key={l} className="hover:text-white transition-colors cursor-pointer">{l}</a>)}
        </div>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/40 text-xs">☀</div>
      </nav>

      {/* Main: asymmetric split — photo left, text right */}
      <div className="flex flex-1 min-h-screen">

        {/* Left — Full-bleed photo panel (55%) */}
        <div className="relative w-[55%] flex-shrink-0 overflow-hidden">
          <img src={AVATAR} alt="Esteban Restrepo"
            className="absolute inset-0 w-full h-full object-cover object-top" />
          {/* Dark gradient overlay right edge — blends into right panel */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, transparent 50%, #060908 100%)" }} />
          {/* Dark overlay bottom */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(6,9,8,0.7) 0%, transparent 40%)" }} />

          {/* Available badge — bottom left of photo */}
          <div className="absolute bottom-8 left-8 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#22c55e]/40 bg-black/50 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="text-[#22c55e] font-mono text-[10px] tracking-[0.16em] uppercase">Available Now</span>
          </div>
        </div>

        {/* Right — Text panel (45%) */}
        <div className="flex-1 flex flex-col justify-center px-10 py-24 relative">
          {/* Very subtle vertical line accent */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-[#22c55e]/15" />

          {/* Location label */}
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/30 mb-8">
            Los Angeles, CA
          </p>

          {/* Role — very large, tight */}
          <h1 className="font-black leading-[0.95] tracking-tighter mb-5" style={{ fontSize: "clamp(2.6rem, 5vw, 3.8rem)" }}>
            UI/UX<br />&amp; Brand<br />Designer
          </h1>

          {/* No-Code — accent color, prominent */}
          <p className="text-[#22c55e] font-extrabold tracking-tight mb-6" style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)" }}>
            No-Code Platform Specialist
          </p>

          {/* Divider */}
          <div className="w-10 h-px bg-[#22c55e]/50 mb-6" />

          {/* Name */}
          <p className="text-white/55 text-base font-medium tracking-wide mb-8">
            Esteban Restrepo Tabares &nbsp;·&nbsp; 12 Years
          </p>

          {/* Value prop */}
          <p className="text-white/45 text-sm leading-[1.75] max-w-xs mb-12">
            Design systems that convert.<br />
            No-code solutions that scale.<br />
            Figma to production — zero loss.
          </p>

          {/* Stats — compact vertical list */}
          <div className="flex flex-col gap-4">
            {[{ n:"12", l:"Years of Experience" }, { n:"36+", l:"Projects Shipped" }, { n:"5", l:"Companies" }].map(s => (
              <div key={s.l} className="flex items-center gap-4">
                <span className="text-xl font-black tabular-nums w-12">{s.n}</span>
                <span className="text-white/30 font-mono text-[10px] uppercase tracking-[0.14em]">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
