import type { Answers } from '../../types'
import { RESEARCH_POINTS_A, RESEARCH_POINTS_B } from '../../data/points'

interface Props {
  track: 'a' | 'b'
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

interface AchievementOption {
  key: keyof Pick<Answers, 'achievementPatent' | 'achievementFund' | 'achievementPapers' | 'achievementOther'>
  label: string
  sublabel: string
}

const ACHIEVEMENTS: AchievementOption[] = [
  {
    key: 'achievementPatent',
    label: 'Patented invention',
    sublabel: 'At least one patent registered with your name',
  },
  {
    key: 'achievementFund',
    label: 'Competitive research funding',
    sublabel: 'Received competitive grants from a foreign government 3 or more times',
  },
  {
    key: 'achievementPapers',
    label: 'Published academic papers',
    sublabel: '3 or more papers in indexed journals where you are 1st or corresponding author',
  },
  {
    key: 'achievementOther',
    label: 'Other recognized research achievement',
    sublabel: 'Any other research achievement recognized by Japan\'s Minister of Justice',
  },
]

export default function AchievementsStep({ track, answers, onChange }: Props) {
  const count = ACHIEVEMENTS.filter(a => answers[a.key]).length

  const sectionPts = track === 'a'
    ? (count >= 2 ? RESEARCH_POINTS_A.twoPlus : count === 1 ? RESEARCH_POINTS_A.one : 0)
    : (count >= 1 ? RESEARCH_POINTS_B : 0)

  const ruleNote = track === 'a'
    ? 'One qualifying achievement = 20 pts · Two or more = 25 pts total'
    : 'Any qualifying achievement = 15 pts (section maximum)'

  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">Research achievements</p>
        <p className="step-subtitle">Check all that apply. These are optional — skip if none apply.</p>
      </div>

      <div className="space-y-2.5">
        {ACHIEVEMENTS.map(opt => {
          const checked = answers[opt.key]
          return (
            <button
              key={opt.key}
              onClick={() => onChange({ [opt.key]: !checked })}
              className={`option-card w-full text-left flex items-start gap-3.5 ${checked ? 'selected' : ''}`}
            >
              <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                checked ? 'bg-blue-DEFAULT border-blue-DEFAULT' : 'border-border bg-surface'
              }`}>
                {checked && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-ink text-sm leading-snug">{opt.label}</div>
                <div className="text-xs text-ink-2 mt-0.5 font-body">{opt.sublabel}</div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Running points summary */}
      <div className={`rounded-xl border p-4 flex items-center gap-3 transition-colors ${
        sectionPts > 0
          ? 'bg-blue-light border-blue/20'
          : 'bg-surface-2 border-border'
      }`}>
        <div className={`score-num text-2xl font-medium ${sectionPts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
          {sectionPts > 0 ? `+${sectionPts}` : '—'}
        </div>
        <div className="text-xs text-ink-2 font-body leading-snug">
          <strong className="font-display text-ink">Research achievement points</strong><br />
          {ruleNote}
        </div>
      </div>
    </div>
  )
}
