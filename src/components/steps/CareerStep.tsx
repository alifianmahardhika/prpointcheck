import type { Answers, Track } from '../../types'

interface Props {
  track: Track
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

interface CareerOption {
  value: string
  label: string
  pts: number
}

function getCareerOptions(track: Track): { title: string; subtitle: string; options: CareerOption[] } {
  if (track === 'a') {
    return {
      title: 'How many years of research or teaching experience do you have?',
      subtitle: 'Count experience related to research, research guidance, or education in the field you intend to work in.',
      options: [
        { value: '7plus', label: '7 years or more', pts: 15 },
        { value: '5plus', label: '5 – 6 years', pts: 10 },
        { value: '3plus', label: '3 – 4 years', pts: 5 },
        { value: 'under3', label: 'Under 3 years', pts: 0 },
      ],
    }
  }
  if (track === 'b') {
    return {
      title: 'How many years of relevant work experience do you have?',
      subtitle: 'Count experience directly related to the specialized or technical activities you intend to engage in.',
      options: [
        { value: '10plus', label: '10 years or more', pts: 20 },
        { value: '7plus', label: '7 – 9 years', pts: 15 },
        { value: '5plus', label: '5 – 6 years', pts: 10 },
        { value: '3plus', label: '3 – 4 years', pts: 5 },
        { value: 'under3', label: 'Under 3 years', pts: 0 },
      ],
    }
  }
  // track c
  return {
    title: 'How many years of business management experience do you have?',
    subtitle: 'Count experience related to the management or operation of a business.',
    options: [
      { value: '10plus', label: '10 years or more', pts: 25 },
      { value: '7plus', label: '7 – 9 years', pts: 20 },
      { value: '5plus', label: '5 – 6 years', pts: 15 },
      { value: '3plus', label: '3 – 4 years', pts: 10 },
      { value: 'under3', label: 'Under 3 years', pts: 0 },
    ],
  }
}

export default function CareerStep({ track, answers, onChange }: Props) {
  const { title, subtitle, options } = getCareerOptions(track)

  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">{title}</p>
        <p className="step-subtitle">{subtitle}</p>
      </div>

      <div className="space-y-2.5">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange({ careerYears: opt.value as Answers['careerYears'] })}
            className={`option-card w-full text-left flex items-center gap-4 ${
              answers.careerYears === opt.value ? 'selected' : ''
            }`}
          >
            <div className="flex-1 font-display font-semibold text-ink text-sm">{opt.label}</div>
            <div className={`flex-shrink-0 score-num text-base font-medium ${opt.pts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
              {opt.pts > 0 ? `+${opt.pts}` : '—'}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
