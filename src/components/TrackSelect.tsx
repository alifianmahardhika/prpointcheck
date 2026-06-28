import type { Track } from '../types'
import { TRACK_INFO } from '../data/points'

interface TrackSelectProps {
  onSelect: (track: Track) => void
}

export default function TrackSelect({ onSelect }: TrackSelectProps) {
  return (
    <section id="track-select" className="bg-ground px-4 py-14">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs font-display font-semibold tracking-widest text-ink/40 uppercase mb-2">
            Step 1
          </p>
          <h2 className="font-display text-2xl font-bold text-ink">
            Which activity applies to you?
          </h2>
          <p className="text-sm text-ink-2 mt-2 font-body max-w-sm mx-auto">
            Choose the category that best matches the work you'll be doing in Japan.
            This determines which scoring table applies.
          </p>
        </div>

        <div className="space-y-3">
          {(Object.entries(TRACK_INFO) as [Track, typeof TRACK_INFO[Track]][]).map(([key, info]) => (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className="w-full text-left option-card group flex items-start gap-4 p-5"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-light flex items-center justify-center text-xl">
                {info.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-medium text-blue-DEFAULT/70">
                    HSP {info.code}
                  </span>
                  <span className="font-display font-semibold text-ink text-base">
                    {info.name}
                  </span>
                </div>
                <p className="text-sm text-ink-2 mt-1 font-body leading-snug">
                  {info.description}
                </p>
              </div>
              <svg
                className="flex-shrink-0 w-5 h-5 text-border group-hover:text-blue-DEFAULT transition-colors mt-0.5"
                fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-ink/40 mt-6 font-body">
          Not sure which applies? Researchers and academics → (i)(a) · Engineers and IT → (i)(b) · Business leaders → (i)(c)
        </p>
      </div>
    </section>
  )
}
