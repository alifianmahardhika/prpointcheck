interface HeroProps {
  onStart: () => void
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white px-4 pt-14 pb-16">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Official badge */}
      <div className="relative flex justify-center mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-xs font-body text-white/70">
          <span className="w-1.5 h-1.5 rounded-full bg-green-DEFAULT inline-block" />
          Based on official MOJ point tables
        </span>
      </div>

      {/* Headline */}
      <div className="relative max-w-2xl mx-auto text-center space-y-5">
        <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
          Do you qualify for Japan's<br />
          <span className="text-white/90">fast-track permanent residence?</span>
        </h1>
        <p className="font-body text-base text-white/60 max-w-lg mx-auto leading-relaxed">
          Japan's Highly Skilled Professional (HSP) points system lets you skip the standard
          10-year wait. This applies to engineer / specialist visa (技人国) holders too —
          answer a few questions and find out your score in under two minutes.
        </p>
      </div>

      {/* Threshold callouts */}
      <div className="relative max-w-sm mx-auto mt-10 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/12 bg-white/6 p-4 text-center">
          <div className="score-num text-4xl font-medium text-white">70</div>
          <div className="text-xs text-white/50 mt-1 font-body">points</div>
          <div className="text-sm font-display font-semibold text-white/80 mt-2">PR in 3 years</div>
          <div className="text-xs text-white/40 mt-0.5">HSP status</div>
        </div>
        <div className="rounded-xl border border-red/40 bg-red/10 p-4 text-center">
          <div className="score-num text-4xl font-medium text-white">80</div>
          <div className="text-xs text-white/50 mt-1 font-body">points</div>
          <div className="text-sm font-display font-semibold text-white/80 mt-2">PR in 1 year</div>
          <div className="text-xs text-red-DEFAULT/80 mt-0.5">Accelerated</div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative flex justify-center mt-10">
        <button onClick={onStart} className="btn-primary bg-red-DEFAULT hover:bg-red-dark text-white px-8 py-4 text-base">
          Check Your Points
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Standard route note */}
      <p className="relative text-center text-xs text-white/35 mt-6 font-body">
        Don't qualify via points? The standard route requires 10 years of continuous residence.
      </p>
    </section>
  )
}
