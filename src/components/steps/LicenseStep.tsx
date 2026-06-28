import type { Answers } from '../../types'

interface Props {
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

const OPTIONS = [
  {
    value: 'none' as const,
    label: 'No qualifying license',
    sublabel: '',
    pts: 0,
  },
  {
    value: 'one' as const,
    label: 'One qualifying license',
    sublabel: 'A Japanese national license OR a license from the IT notification list',
    pts: 5,
  },
  {
    value: 'twoplus' as const,
    label: 'Two or more qualifying licenses',
    sublabel: 'Multiple national licenses or IT notification licenses',
    pts: 10,
  },
]

export default function LicenseStep({ answers, onChange }: Props) {
  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">Professional licenses</p>
        <p className="step-subtitle">
          Count Japanese national licenses that authorize you to perform specific work, or
          qualifications on the official IT notification list.
        </p>
      </div>

      <div className="space-y-2.5">
        {OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange({ licenseCount: opt.value })}
            className={`option-card w-full text-left flex items-center gap-4 ${
              answers.licenseCount === opt.value ? 'selected' : ''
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

      <p className="text-xs text-ink/40 font-body">
        Examples of qualifying IT licenses: Oracle Database Administrator, AWS Certified Solutions Architect,
        Cisco CCNP, and others listed in the ISA notification.
      </p>
    </div>
  )
}
