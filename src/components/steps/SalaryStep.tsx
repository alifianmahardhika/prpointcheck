// Salary step for track (c) — no age dependency, different salary scale
import type { Answers, SalaryRangeC } from '../../types'
import { SALARY_POINTS_C, SALARY_LABELS_C } from '../../data/points'

interface Props {
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

const SALARY_OPTIONS: SalaryRangeC[] = [
  'under3', '3to10', '10to15', '15to20', '20to25', '25to30', '30plus'
]

export default function SalaryStep({ answers, onChange }: Props) {
  return (
    <div className="step-enter space-y-4">
      <div>
        <p className="step-title">Expected annual salary</p>
        <p className="step-subtitle">
          Base salary + bonuses only. Exclude commuting, housing, and family allowances.
          <span className="text-amber-DEFAULT"> Minimum ¥3M required.</span>
        </p>
      </div>

      <div className="space-y-2.5">
        {SALARY_OPTIONS.map(range => {
          const pts = SALARY_POINTS_C[range]
          const isBlocked = range === 'under3'

          return (
            <button
              key={range}
              onClick={() => onChange({ salary: range })}
              className={`option-card w-full text-left flex items-center gap-4 ${
                answers.salary === range ? 'selected' : ''
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-ink text-sm">{SALARY_LABELS_C[range]}</div>
                {isBlocked && (
                  <div className="text-xs text-red-DEFAULT mt-0.5 font-body">Does not meet ¥3M requirement</div>
                )}
              </div>
              <div className={`flex-shrink-0 score-num text-base font-medium ${
                isBlocked ? 'text-red-DEFAULT' :
                pts > 0 ? 'text-blue-DEFAULT' :
                'text-ink/30'
              }`}>
                {isBlocked ? '✕' : pts > 0 ? `+${pts}` : '—'}
              </div>
            </button>
          )
        })}
      </div>

      {answers.salary === 'under3' && (
        <div className="rounded-xl bg-red-light border border-red/20 p-4 text-sm text-red-dark font-body">
          <strong className="font-display">Annual salary below ¥3M</strong><br />
          Track (i)(c) requires an annual salary exceeding ¥3,000,000. You would not
          qualify for HSP status at this salary level.
        </div>
      )}
    </div>
  )
}
