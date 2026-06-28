import type { Answers } from '../../types'

interface Props {
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

const OPTIONS = [
  {
    value: 'rep_director' as const,
    label: 'Representative director or representative executive officer',
    sublabel: 'The person who legally represents the organization',
    pts: 10,
  },
  {
    value: 'board_member' as const,
    label: 'Board member, executive officer, or executive member',
    sublabel: 'A director, officer, or member responsible for executing operations',
    pts: 5,
  },
  {
    value: 'none' as const,
    label: 'Neither of the above',
    sublabel: '',
    pts: 0,
  },
]

export default function PositionStep({ answers, onChange }: Props) {
  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">Your position in the organization</p>
        <p className="step-subtitle">
          Select the highest qualifying role you hold.
        </p>
      </div>

      <div className="space-y-2.5">
        {OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange({ position: opt.value })}
            className={`option-card w-full text-left flex items-center gap-4 ${
              answers.position === opt.value ? 'selected' : ''
            }`}
          >
            <div className="flex-1 min-w-0">
              <div className="font-display font-semibold text-ink text-sm leading-snug">{opt.label}</div>
              {opt.sublabel && (
                <div className="text-xs text-ink-2 mt-0.5 font-body">{opt.sublabel}</div>
              )}
            </div>
            <div className={`flex-shrink-0 score-num text-base font-medium ${opt.pts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
              {opt.pts > 0 ? `+${opt.pts}` : '—'}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
