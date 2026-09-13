import { useState } from 'react'
import type { ChecklistInputs, DependentInfo, HealthInsuranceType, LookbackTier, ResidenceStatus } from '../types'
import { RESIDENCE_STATUS_LABELS } from '../data/documents'

interface Props {
  inputs: ChecklistInputs
  onChange: (partial: Partial<ChecklistInputs>) => void
  scoreNow: number
  onSubmit: () => void
  onBack: () => void
}

const STATUS_OPTIONS: ResidenceStatus[] = ['work', 'hsp_designated', 'spouse_jp_pr', 'ltr', 'family_stay']

const LOOKBACK_OPTIONS: Array<{ value: LookbackTier; label: string; sublabel: string }> = [
  { value: '80_1yr', label: '80+ points as of 1 year ago', sublabel: 'Qualifies for the fastest points route' },
  { value: '70_3yr', label: '70–79 points as of 3 years ago', sublabel: 'Qualifies for the 3-year points route' },
  { value: 'none', label: 'Neither', sublabel: "I didn't hold this score at either lookback date" },
]

const INSURANCE_OPTIONS: Array<{ value: HealthInsuranceType; label: string }> = [
  { value: 'physical_card', label: 'Physical health insurance card (still valid)' },
  { value: 'mynaportal', label: 'マイナ保険証 (My Number health insurance)' },
  { value: 'kakunin_shou', label: 'Neither — I have a 資格確認証' },
]

let dependentCounter = 0

export default function ChecklistIntake({ inputs, onChange, scoreNow, onSubmit, onBack }: Props) {
  const [error, setError] = useState<string | null>(null)

  function addDependent() {
    dependentCounter += 1
    const dep: DependentInfo = {
      id: `dep-${dependentCounter}`,
      name: `Dependent ${inputs.dependents.length + 1}`,
      status: 'family_stay',
      hasIndependentIncome: false,
    }
    onChange({ dependents: [...inputs.dependents, dep] })
  }

  function updateDependent(id: string, partial: Partial<DependentInfo>) {
    onChange({
      dependents: inputs.dependents.map(d => (d.id === id ? { ...d, ...partial } : d)),
    })
  }

  function removeDependent(id: string) {
    onChange({ dependents: inputs.dependents.filter(d => d.id !== id) })
  }

  function handleSubmit() {
    if (!inputs.residenceStatus) {
      setError('Select your current residence status.')
      return
    }
    if (!inputs.lookbackTier) {
      setError('Select your points score at the lookback date.')
      return
    }
    if (!inputs.healthInsuranceType) {
      setError('Select your health insurance format.')
      return
    }
    setError(null)
    onSubmit()
  }

  return (
    <div className="min-h-screen bg-ground">
      <header className="bg-surface border-b border-border px-4 py-3 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-ink-2 hover:bg-ground transition-colors"
            aria-label="Go back"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-body text-ink/50">Document checklist</div>
            <div className="font-display font-semibold text-ink text-sm">A few more details</div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Residence status */}
        <section className="space-y-3">
          <div>
            <p className="step-title">Current residence status</p>
            <p className="step-subtitle">Determines the base document set and which application form applies.</p>
          </div>
          <div className="space-y-2.5">
            {STATUS_OPTIONS.map(status => (
              <button
                key={status}
                onClick={() => onChange({ residenceStatus: status })}
                className={`option-card w-full text-left ${inputs.residenceStatus === status ? 'selected' : ''}`}
              >
                <div className="font-display font-semibold text-ink text-sm leading-snug">
                  {RESIDENCE_STATUS_LABELS[status]}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Lookback score */}
        <section className="space-y-3">
          <div>
            <p className="step-title">Points score at lookback date</p>
            <p className="step-subtitle">
              Your current score is <strong className="text-ink">{scoreNow}</strong>. This determines fast-track
              eligibility and which lookback evidence is needed.
            </p>
          </div>
          <div className="space-y-2.5">
            {LOOKBACK_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => onChange({ lookbackTier: opt.value })}
                className={`option-card w-full text-left ${inputs.lookbackTier === opt.value ? 'selected' : ''}`}
              >
                <div className="font-display font-semibold text-ink text-sm leading-snug">{opt.label}</div>
                <div className="text-xs text-ink-2 mt-0.5 font-body">{opt.sublabel}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Payroll deduction */}
        <section className="space-y-3">
          <p className="step-title">Payroll tax deduction</p>
          <ToggleRow
            label="Has your resident tax been deducted from your salary (特別徴収) for the entire lookback period?"
            value={inputs.payrollDeducted}
            onChange={v => onChange({ payrollDeducted: v })}
          />
        </section>

        {/* Health insurance format */}
        <section className="space-y-3">
          <div>
            <p className="step-title">Health insurance format</p>
            <p className="step-subtitle">Japan is transitioning from physical cards to My Number-linked coverage.</p>
          </div>
          <div className="space-y-2.5">
            {INSURANCE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => onChange({ healthInsuranceType: opt.value })}
                className={`option-card w-full text-left ${inputs.healthInsuranceType === opt.value ? 'selected' : ''}`}
              >
                <div className="font-display font-semibold text-ink text-sm leading-snug">{opt.label}</div>
              </button>
            ))}
          </div>
          <ToggleRow
            label="Have you stayed with the same employer-based insurer for the entire 2-year window?"
            value={inputs.insurerContinuity}
            onChange={v => onChange({ insurerContinuity: v })}
          />
        </section>

        {/* Business owner */}
        <section className="space-y-3">
          <p className="step-title">Business ownership</p>
          <ToggleRow
            label="Are you a business owner / company representative?"
            value={inputs.isBusinessOwner}
            onChange={v => onChange({ isBusinessOwner: v })}
          />
        </section>

        {/* Dependents */}
        <section className="space-y-3">
          <div>
            <p className="step-title">Dependents applying with you</p>
            <p className="step-subtitle">Each dependent files a separate application, but some documents are shared.</p>
          </div>

          <div className="space-y-3">
            {inputs.dependents.map(dep => (
              <div key={dep.id} className="card p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={dep.name}
                    onChange={e => updateDependent(dep.id, { name: e.target.value })}
                    className="flex-1 min-w-0 font-display font-semibold text-sm text-ink bg-transparent border-b border-border focus:outline-none focus:border-blue py-1"
                    placeholder="Dependent name"
                  />
                  <button
                    onClick={() => removeDependent(dep.id)}
                    className="flex-shrink-0 text-xs text-red-DEFAULT font-body hover:underline"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {STATUS_OPTIONS.map(status => (
                    <button
                      key={status}
                      onClick={() => updateDependent(dep.id, { status })}
                      className={`option-card w-full text-left py-2.5 px-3 ${dep.status === status ? 'selected' : ''}`}
                    >
                      <div className="font-body text-xs text-ink">{RESIDENCE_STATUS_LABELS[status]}</div>
                    </button>
                  ))}
                </div>

                <ToggleRow
                  label="Has this dependent earned independent income in Japan in the past 5 years?"
                  value={dep.hasIndependentIncome}
                  onChange={v => updateDependent(dep.id, { hasIndependentIncome: v })}
                  compact
                />
              </div>
            ))}
          </div>

          <button onClick={addDependent} className="btn-ghost w-full py-3">
            + Add dependent
          </button>
        </section>

        {error && (
          <div className="rounded-xl bg-amber-light border border-amber-DEFAULT/30 p-3 text-sm text-amber-DEFAULT font-body">
            {error}
          </div>
        )}

        <button onClick={handleSubmit} className="btn-primary w-full py-4 text-base">
          Build my checklist
        </button>
      </div>
    </div>
  )
}

function ToggleRow({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string
  value: boolean
  onChange: (v: boolean) => void
  compact?: boolean
}) {
  return (
    <div className={`flex items-center justify-between gap-4 card ${compact ? 'p-3' : 'p-4'}`}>
      <span className="font-body text-sm text-ink-2 flex-1">{label}</span>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => onChange(true)}
          className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-colors ${
            value ? 'bg-blue text-white' : 'bg-surface-2 text-ink-2'
          }`}
        >
          Yes
        </button>
        <button
          onClick={() => onChange(false)}
          className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold transition-colors ${
            !value ? 'bg-blue text-white' : 'bg-surface-2 text-ink-2'
          }`}
        >
          No
        </button>
      </div>
    </div>
  )
}
