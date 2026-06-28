import type { Answers, Track } from '../../types'
import { BONUS_POINTS } from '../../data/points'

interface Props {
  track: Track
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

interface BonusItem {
  key: keyof Answers
  label: string
  sublabel: string
  pts: number
  dependsOn?: keyof Answers  // only show/count when this key is true
  tracks?: Track[]           // only show for these tracks
}

const BONUS_ITEMS: BonusItem[] = [
  // ── Organization status ───────────────────────────────────────────────────
  {
    key: 'bonusInnovation',
    label: 'Organization receives innovation financial support',
    sublabel: 'Your employer receives financial support measures for promoting innovation (as specified in a public notice)',
    pts: BONUS_POINTS.innovation,
  },
  {
    key: 'bonusInnovationSME',
    label: 'That organization is also an SME',
    sublabel: 'The innovation-supported organization qualifies as a small or medium-sized enterprise',
    pts: BONUS_POINTS.innovationSME,
    dependsOn: 'bonusInnovation',
  },
  {
    key: 'bonusLocalGov',
    label: 'Organization is a local government HSP target organization',
    sublabel: 'Designated by the Minister of Justice for accepting highly-skilled foreign workers in local industry zones',
    pts: BONUS_POINTS.localGov,
  },
  {
    key: 'bonusSMEResearch',
    label: 'SME with R&D costs exceeding 3% of revenue',
    sublabel: 'Your organization is an SME whose experiment and R&D costs exceed 3% of total sales revenue',
    pts: BONUS_POINTS.smeResearch,
  },
  // ── Personal qualifications ───────────────────────────────────────────────
  {
    key: 'bonusForeignQual',
    label: 'Foreign work-related qualification or award',
    sublabel: 'A foreign license, qualification, or award related to your work, recognized by Japan\'s Minister of Justice',
    pts: BONUS_POINTS.foreignQual,
  },
  {
    key: 'bonusJapanUni',
    label: 'Graduated from a Japanese university or graduate school',
    sublabel: 'Completed a degree program at a Japanese university or graduate school',
    pts: BONUS_POINTS.japanUni,
  },
  {
    key: 'bonusJapaneseN1',
    label: 'JLPT N1 (or foreign university Japanese major)',
    sublabel: 'Passed JLPT N1 level, or graduated from a foreign university with a Japanese language major',
    pts: BONUS_POINTS.japaneseN1,
  },
  {
    key: 'bonusJapaneseN2',
    label: 'JLPT N2',
    sublabel: 'Passed JLPT N2 level — not available if you already count Japanese university graduation or N1',
    pts: BONUS_POINTS.japaneseN2,
  },
  // ── Academic & project ────────────────────────────────────────────────────
  {
    key: 'bonusGrowthField',
    label: 'Working on a government-designated growth field project',
    sublabel: 'Engaged in an advanced project in a growth field involving relevant ministries and agencies',
    pts: BONUS_POINTS.growthField,
  },
  {
    key: 'bonusTopUniversity',
    label: 'Graduated from a top-ranked university',
    sublabel: 'QS/THE/ARWU top 300, a Top Global University Project school, or an Innovative Asia partner university',
    pts: BONUS_POINTS.topUniversity,
  },
  {
    key: 'bonusJICA',
    label: 'Completed JICA Innovative Asia training (1 year+)',
    sublabel: 'Completed at least one year of training conducted by JICA as part of the Innovative Asia Project',
    pts: BONUS_POINTS.jica,
  },
  // ── Track-specific ────────────────────────────────────────────────────────
  {
    key: 'bonusInvestment100M',
    label: 'Personal investment of ¥100M or more in a Japanese business',
    sublabel: 'You have personally invested ¥100 million or more in trade or business conducted in Japan',
    pts: BONUS_POINTS.investment100M,
    tracks: ['c'],
  },
  {
    key: 'bonusInvestmentMgmt',
    label: 'Engaged in investment management business',
    sublabel: 'Your work involves Type II financial instruments, investment advisory, or investment management business',
    pts: BONUS_POINTS.investmentMgmt,
    tracks: ['b', 'c'],
  },
]

export default function BonusesStep({ track, answers, onChange }: Props) {
  // N2 is mutually exclusive with japanUni + N1
  const n2Disabled = answers.bonusJapanUni || answers.bonusJapaneseN1

  function toggle(key: keyof Answers) {
    const current = answers[key] as boolean

    // Special handling for mutual exclusivity
    if (key === 'bonusJapanUni' && !current) {
      // Enabling japanUni disables N2
      onChange({ [key]: true, bonusJapaneseN2: false })
      return
    }
    if (key === 'bonusJapaneseN1' && !current) {
      // Enabling N1 disables N2
      onChange({ [key]: true, bonusJapaneseN2: false })
      return
    }
    if (key === 'bonusInnovation' && current) {
      // Disabling innovation also disables SME bonus
      onChange({ bonusInnovation: false, bonusInnovationSME: false })
      return
    }

    onChange({ [key]: !current })
  }

  const visibleItems = BONUS_ITEMS.filter(item => {
    if (item.tracks && !item.tracks.includes(track)) return false
    if (item.dependsOn && !answers[item.dependsOn]) return false
    return true
  })

  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">Bonus points</p>
        <p className="step-subtitle">
          Check all that apply. All items are optional — skip any that don't apply to you.
        </p>
      </div>

      <div className="space-y-2">
        {visibleItems.map(item => {
          const checked = answers[item.key] as boolean
          const disabled = item.key === 'bonusJapaneseN2' && n2Disabled

          return (
            <button
              key={item.key}
              onClick={() => !disabled && toggle(item.key)}
              disabled={disabled}
              className={`option-card w-full text-left flex items-start gap-3.5 ${
                checked ? 'selected' : ''
              } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                checked ? 'bg-blue-DEFAULT border-blue-DEFAULT' :
                disabled ? 'border-border/50 bg-surface' :
                'border-border bg-surface'
              }`}>
                {checked && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-ink text-sm leading-snug">{item.label}</div>
                <div className="text-xs text-ink-2 mt-0.5 font-body leading-snug">{item.sublabel}</div>
                {disabled && (
                  <div className="text-xs text-amber-DEFAULT mt-0.5 font-body">
                    Not available — already counting Japanese university or N1
                  </div>
                )}
              </div>
              <div className={`flex-shrink-0 score-num text-sm font-medium pt-0.5 ${
                disabled ? 'text-ink/20' :
                checked ? 'text-blue-DEFAULT' :
                'text-ink/40'
              }`}>
                +{item.pts}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
