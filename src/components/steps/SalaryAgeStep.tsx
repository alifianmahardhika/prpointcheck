// Salary + Age step for tracks (a) and (b)
import type { Answers, AgeBracket, SalaryRangeAB } from '../../types'
import { SALARY_MATRIX_AB, SALARY_LABELS_AB } from '../../data/points'

interface Props {
  track: 'a' | 'b'
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
}

const AGE_OPTIONS: { value: AgeBracket; label: string; pts: number }[] = [
  { value: 'under30', label: '29 or under', pts: 15 },
  { value: '30to34', label: '30 – 34', pts: 10 },
  { value: '35to39', label: '35 – 39', pts: 5 },
  { value: '40plus', label: '40 or over', pts: 0 },
]

const ALL_SALARY_RANGES: SalaryRangeAB[] = [
  'under3', '3to4', '4to5', '5to6', '6to7', '7to8', '8to9', '9to10', '10plus'
]

export default function SalaryAgeStep({ track, answers, onChange }: Props) {
  const age = answers.ageBracket as AgeBracket | null
  const salary = answers.salary as SalaryRangeAB | null

  function getSalaryPts(range: SalaryRangeAB): number {
    if (!age) return 0
    return SALARY_MATRIX_AB[age][range] ?? 0
  }

  function isSalaryAvailable(range: SalaryRangeAB): boolean {
    if (!age) return true
    if (range === 'under3' || range === '3to4') return true // always show (0 pts)
    return getSalaryPts(range) > 0
  }

  const hasSalaryFloor = track === 'b'
  const isBlocked = hasSalaryFloor && salary === 'under3'

  return (
    <div className="step-enter space-y-6">
      {/* Age section */}
      <div className="space-y-3">
        <div>
          <p className="step-title">Your age at time of application</p>
          <p className="step-subtitle">Age is calculated on the date you submit your application.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {AGE_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => onChange({ ageBracket: opt.value })}
              className={`option-card text-center py-3.5 ${answers.ageBracket === opt.value ? 'selected' : ''}`}
            >
              <div className="font-display font-semibold text-ink text-sm">{opt.label}</div>
              <div className={`score-num text-xs mt-1 font-medium ${opt.pts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
                {opt.pts > 0 ? `+${opt.pts} age pts` : 'no age pts'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Salary section */}
      <div className="space-y-3">
        <div>
          <p className="step-title">Expected annual salary</p>
          <p className="step-subtitle">
            Base salary + bonuses only. Exclude commuting, housing, and family allowances.
            {hasSalaryFloor && (
              <span className="text-amber-DEFAULT"> Minimum ¥3M required for this track.</span>
            )}
          </p>
        </div>

        {!age && (
          <div className="rounded-lg bg-blue-light border border-blue/20 px-4 py-3 text-sm text-blue-DEFAULT font-body">
            Select your age bracket above to see which salary ranges apply.
          </div>
        )}

        <div className="space-y-2">
          {ALL_SALARY_RANGES.filter(r => {
            if (!age) return true
            return isSalaryAvailable(r)
          }).map(range => {
            const pts = age ? getSalaryPts(range) : 0
            const available = !age || isSalaryAvailable(range)
            const isUnder3 = range === 'under3'
            const is3to4 = range === '3to4'
            const noPoints = pts === 0

            return (
              <button
                key={range}
                onClick={() => onChange({ salary: range })}
                className={`option-card w-full text-left flex items-center gap-4 ${
                  answers.salary === range ? 'selected' : ''
                } ${!available ? 'opacity-40 cursor-not-allowed' : ''}`}
                disabled={!available}
              >
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-ink text-sm">{SALARY_LABELS_AB[range]}</div>
                  {isUnder3 && hasSalaryFloor && (
                    <div className="text-xs text-red-DEFAULT mt-0.5 font-body">Does not meet ¥3M requirement</div>
                  )}
                  {is3to4 && hasSalaryFloor && (
                    <div className="text-xs text-amber-DEFAULT mt-0.5 font-body">Minimum ¥3M+ required — verify your exact salary</div>
                  )}
                  {!age && !isUnder3 && !is3to4 && (
                    <div className="text-xs text-ink/40 mt-0.5 font-body">Select age to see points</div>
                  )}
                </div>
                <div className={`flex-shrink-0 score-num text-base font-medium ${
                  isUnder3 ? 'text-red-DEFAULT' :
                  !age ? 'text-ink/30' :
                  pts > 0 ? 'text-blue-DEFAULT' :
                  'text-ink/30'
                }`}>
                  {isUnder3 ? '✕' : !age ? '—' : pts > 0 ? `+${pts}` : noPoints ? '—' : `+${pts}`}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {isBlocked && (
        <div className="rounded-xl bg-red-light border border-red/20 p-4 text-sm text-red-dark font-body">
          <strong className="font-display">Annual salary below ¥3M</strong><br />
          Track (i)(b) requires an annual salary exceeding ¥3,000,000. You may still
          complete the calculator to see your points, but you would not qualify for HSP status
          at this salary level.
        </div>
      )}
    </div>
  )
}
