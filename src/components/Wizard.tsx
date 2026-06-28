import { useState } from 'react'
import type { Answers, Track } from '../types'
import type { ScoreResult } from '../lib/scoring'
import { TRACK_INFO } from '../data/points'
import ScoreBar from './ScoreBar'
import EducationStep from './steps/EducationStep'
import CareerStep from './steps/CareerStep'
import SalaryAgeStep from './steps/SalaryAgeStep'
import SalaryStep from './steps/SalaryStep'
import AchievementsStep from './steps/AchievementsStep'
import LicenseStep from './steps/LicenseStep'
import PositionStep from './steps/PositionStep'
import BonusesStep from './steps/BonusesStep'

type StepId = 'education' | 'career' | 'salary_age' | 'salary_c' | 'achievements' | 'license' | 'position' | 'bonuses'

function getSteps(track: Track): StepId[] {
  if (track === 'a') return ['education', 'career', 'salary_age', 'achievements', 'bonuses']
  if (track === 'b') return ['education', 'career', 'salary_age', 'achievements', 'license', 'bonuses']
  return ['education', 'career', 'salary_c', 'position', 'bonuses']
}

const STEP_LABELS: Record<StepId, string> = {
  education: 'Education',
  career: 'Career',
  salary_age: 'Salary & Age',
  salary_c: 'Salary',
  achievements: 'Research',
  license: 'License',
  position: 'Position',
  bonuses: 'Bonuses',
}

interface WizardProps {
  answers: Answers
  onChange: (partial: Partial<Answers>) => void
  onComplete: () => void
  onBack: () => void
  scoreResult: ScoreResult
}

export default function Wizard({ answers, onChange, onComplete, onBack, scoreResult }: WizardProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [key, setKey] = useState(0) // force re-render for animation

  const track = answers.track!
  const steps = getSteps(track)
  const currentStep = steps[stepIndex]
  const isLast = stepIndex === steps.length - 1
  const trackInfo = TRACK_INFO[track]

  function goNext() {
    if (isLast) {
      onComplete()
    } else {
      setKey(k => k + 1)
      setStepIndex(i => i + 1)
    }
  }

  function goPrev() {
    if (stepIndex === 0) {
      onBack()
    } else {
      setKey(k => k + 1)
      setStepIndex(i => i - 1)
    }
  }

  return (
    <div className="min-h-screen bg-ground flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-border px-4 py-3 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={goPrev}
            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-ink-2 hover:bg-ground transition-colors"
            aria-label="Go back"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-ink/40 uppercase tracking-widest">
                HSP {trackInfo.code}
              </span>
              <span className="text-[10px] text-ink/30">·</span>
              <span className="text-[10px] font-body text-ink/50">
                Step {stepIndex + 1} of {steps.length}
              </span>
            </div>
            {/* Progress dots */}
            <div className="flex items-center gap-1.5 mt-1.5">
              {steps.map((s, i) => (
                <div
                  key={s}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i < stepIndex ? 'bg-blue-DEFAULT w-3' :
                    i === stepIndex ? 'bg-blue-DEFAULT w-5' :
                    'bg-border w-3'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex-shrink-0 text-xs font-body text-ink/50">
            {STEP_LABELS[currentStep]}
          </div>
        </div>
      </header>

      {/* Step content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-6 pb-32">
        <div key={key}>
          {currentStep === 'education' && (
            <EducationStep track={track} answers={answers} onChange={onChange} />
          )}
          {currentStep === 'career' && (
            <CareerStep track={track} answers={answers} onChange={onChange} />
          )}
          {currentStep === 'salary_age' && (
            <SalaryAgeStep track={track as 'a' | 'b'} answers={answers} onChange={onChange} />
          )}
          {currentStep === 'salary_c' && (
            <SalaryStep answers={answers} onChange={onChange} />
          )}
          {currentStep === 'achievements' && (
            <AchievementsStep track={track as 'a' | 'b'} answers={answers} onChange={onChange} />
          )}
          {currentStep === 'license' && (
            <LicenseStep answers={answers} onChange={onChange} />
          )}
          {currentStep === 'position' && (
            <PositionStep answers={answers} onChange={onChange} />
          )}
          {currentStep === 'bonuses' && (
            <BonusesStep track={track} answers={answers} onChange={onChange} />
          )}
        </div>
      </main>

      {/* Next / See Results button — above score bar */}
      <div className="fixed bottom-[72px] left-0 right-0 z-40 px-4 pb-2 bg-gradient-to-t from-ground via-ground to-transparent pt-4">
        <div className="max-w-2xl mx-auto">
          <button onClick={goNext} className="btn-primary w-full py-4 text-base">
            {isLast ? 'See My Results' : 'Next'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Score bar */}
      <ScoreBar scoreResult={scoreResult} />
    </div>
  )
}
