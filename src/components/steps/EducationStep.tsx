import type { Answers, Track } from '../../types'

interface Props {
  track: Track
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

interface DegreeOption {
  value: string
  label: string
  sublabel: string
  pts: number
}

function getDegreeOptions(track: Track): DegreeOption[] {
  if (track === 'a') {
    return [
      { value: 'doctorate', label: 'Doctorate (PhD)', sublabel: 'Excluding professional degrees', pts: 30 },
      { value: 'masters', label: "Master's degree", sublabel: 'Including professional degrees', pts: 20 },
      { value: 'bachelor', label: "Bachelor's degree", sublabel: 'Or equivalent qualification', pts: 10 },
      { value: 'none', label: 'Below bachelor\'s', sublabel: 'No qualifying degree', pts: 0 },
    ]
  }
  if (track === 'b') {
    return [
      { value: 'doctorate', label: 'Doctorate (PhD)', sublabel: 'Excluding professional degrees', pts: 30 },
      { value: 'mba_mot', label: 'MBA / MOT', sublabel: 'Professional degree in business management', pts: 25 },
      { value: 'masters', label: "Master's degree", sublabel: 'Including other professional degrees', pts: 20 },
      { value: 'bachelor', label: "Bachelor's degree", sublabel: 'Or equivalent qualification', pts: 10 },
      { value: 'none', label: 'Below bachelor\'s', sublabel: 'No qualifying degree', pts: 0 },
    ]
  }
  // track c
  return [
    { value: 'mba_mot', label: 'MBA / MOT', sublabel: 'Professional degree in business management', pts: 25 },
    { value: 'doctorate', label: 'Doctorate or Master\'s', sublabel: 'Any doctoral or master\'s degree', pts: 20 },
    { value: 'masters', label: "Master's degree (non-MBA/MOT)", sublabel: 'Academic master\'s', pts: 20 },
    { value: 'bachelor', label: "Bachelor's degree", sublabel: 'Or equivalent qualification', pts: 10 },
    { value: 'none', label: 'Below bachelor\'s', sublabel: 'No qualifying degree', pts: 0 },
  ]
}

export default function EducationStep({ track, answers, onChange }: Props) {
  const options = getDegreeOptions(track)

  // For track c, doctorate and masters both give 20 pts — collapse them
  const displayOptions = track === 'c'
    ? options.filter(o => o.value !== 'masters')  // keep the combined doctorate/masters option
    : options

  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">What is your highest academic qualification?</p>
        <p className="step-subtitle">
          Only your highest degree counts — except the multiple-fields bonus below.
        </p>
      </div>

      <div className="space-y-2.5">
        {displayOptions.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange({ degree: opt.value })}
            className={`option-card w-full text-left flex items-center gap-4 ${
              answers.degree === opt.value ||
              (track === 'c' && opt.value === 'doctorate' && (answers.degree === 'doctorate' || answers.degree === 'masters'))
                ? 'selected' : ''
            }`}
          >
            <div className="flex-1 min-w-0">
              <div className="font-display font-semibold text-ink text-sm leading-snug">{opt.label}</div>
              <div className="text-xs text-ink-2 mt-0.5 font-body">{opt.sublabel}</div>
            </div>
            <div className={`flex-shrink-0 score-num text-base font-medium ${opt.pts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
              {opt.pts > 0 ? `+${opt.pts}` : '—'}
            </div>
          </button>
        ))}
      </div>

      {/* Multiple degrees bonus */}
      <button
        onClick={() => onChange({ multipleDegrees: !answers.multipleDegrees })}
        className={`option-card w-full text-left flex items-center gap-4 mt-4 ${answers.multipleDegrees ? 'selected' : ''}`}
      >
        <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
          answers.multipleDegrees ? 'bg-blue-DEFAULT border-blue-DEFAULT' : 'border-border bg-surface'
        }`}>
          {answers.multipleDegrees && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-ink text-sm leading-snug">
            Degrees in multiple different fields
          </div>
          <div className="text-xs text-ink-2 mt-0.5 font-body">
            You hold qualifying degrees in two or more different academic disciplines
          </div>
        </div>
        <div className="flex-shrink-0 score-num text-base font-medium text-blue-DEFAULT">+5</div>
      </button>
    </div>
  )
}
