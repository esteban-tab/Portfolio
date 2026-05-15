const AVATAR = "https://5d90fc92-a687-4e00-9328-4ae6eda80871-00-2c2fvq971ph1g.riker.replit.dev/avatar.jpg";

export function HeroEditorial() {
  return (
    <div className="min-h-screen bg-[#f5f0ea] text-[#1a1a1a] flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-black/8">
        <div className="flex items-center gap-2.5">
          <img src={AVATAR} className="w-7 h-7 rounded-full object-cover object-top border border-black/15" />
          <span className="font-bold text-sm tracking-tight text-[#1a1a1a]">ER.</span>
        </div>
        <div className="flex gap-8 text-[11px] font-medium tracking-widest uppercase text-[#1a1a1a]/35">
          {["About","Expertise","Work","Experience"].map(l => <a key={l} className="hover:text-[#1a5c35] transition-colors cursor-pointer">{l}</a>)}
        </div>
        <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[#1a1a1a]/40 text-xs">☽</div>
      </nav>

      {/* Hero — Centered Editorial */}
      <div className="flex-1 flex flex-col items-center justify-center px-10 py-12 text-center max-w-5xl mx-auto w-full">

        {/* Wide cinematic photo strip */}
        <div className="relative w-full max-w-[420px] mb-10">
          <div className="relative overflow-hidden rounded-2xl" style={{ height: 280 }}>
            <img src={AVATAR} alt="Esteban" className="w-full h-full object-cover object-top scale-110" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(245,240,234,0.85) 100%)" }} />
          </div>
          {/* Status badge overlaid on photo */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1a5c35]/30 bg-white/80 backdrop-blur-sm shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a5c35] animate-pulse" />
            <span className="text-[#1a5c35] font-mono text-[10px] tracking-[0.16em] uppercase">Available · Los Angeles</span>
          </div>
        </div>

        {/* Name — given prominence here */}
        <p className="font-semibold text-lg text-[#1a1a1a]/50 tracking-wide mb-3">
          Esteban Restrepo Tabares
        </p>

        {/* Role — editorial large type */}
        <h1 className="font-black leading-[1.0] tracking-tighter mb-4 text-[#1a1a1a]" style={{ fontSize: "clamp(2.8rem, 6vw, 4.2rem)" }}>
          UI/UX & Brand<br />Designer
        </h1>

        {/* Specialty pills row */}
        <div className="flex items-center gap-3 mb-8 flex-wrap justify-center">
          <span className="px-4 py-1.5 rounded-full bg-[#1a5c35] text-white font-semibold text-sm tracking-tight">No-Code Specialist</span>
          <span className="w-1 h-1 rounded-full bg-[#1a1a1a]/20" />
          <span className="px-4 py-1.5 rounded-full border border-[#1a1a1a]/20 text-[#1a1a1a]/60 text-sm">12 Years</span>
          <span className="w-1 h-1 rounded-full bg-[#1a1a1a]/20" />
          <span className="px-4 py-1.5 rounded-full border border-[#1a1a1a]/20 text-[#1a1a1a]/60 text-sm">36+ Projects</span>
        </div>

        {/* Tagline */}
        <p className="text-[#1a1a1a]/50 text-base leading-relaxed max-w-md mb-12">
          Design systems that convert. No-code solutions that scale.<br />From Figma to production without translation loss.
        </p>

        {/* Stats row — horizontal rule treatment */}
        <div className="w-full max-w-sm border-t border-b border-[#1a1a1a]/12 py-6 flex items-center justify-around">
          {[{ n:"12", l:"Years of craft" }, { n:"36+", l:"Projects shipped" }, { n:"5", l:"Companies" }].map(s => (
            <div key={s.l} className="text-center">
              <div className="text-3xl font-black tabular-nums text-[#1a1a1a]">{s.n}</div>
              <div className="text-[#1a1a1a]/35 font-mono text-[10px] uppercase tracking-[0.14em] mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
