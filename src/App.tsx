import { useState } from 'react'
import type { AppScreen, Answers, ChecklistInputs, Track } from './types'
import { INITIAL_ANSWERS, INITIAL_CHECKLIST_INPUTS } from './types'
import { calculateScore } from './lib/scoring'
import { buildChecklist } from './lib/checklist'
import Hero from './components/Hero'
import TrackSelect from './components/TrackSelect'
import Wizard from './components/Wizard'
import Result from './components/Result'
import PrOverview from './components/PrOverview'
import ChecklistIntake from './components/ChecklistIntake'
import DocumentChecklist from './components/DocumentChecklist'

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('landing')
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS)
  const [checklistInputs, setChecklistInputs] = useState<ChecklistInputs>(INITIAL_CHECKLIST_INPUTS)
  const [checklistBuilt, setChecklistBuilt] = useState(false)

  function handleTrackSelect(track: Track) {
    setAnswers({ ...INITIAL_ANSWERS, track })
    setScreen('wizard')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleAnswerChange(partial: Partial<Answers>) {
    setAnswers(prev => ({ ...prev, ...partial }))
  }

  function handleComplete() {
    setScreen('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleRestart() {
    setAnswers(INITIAL_ANSWERS)
    setChecklistInputs(INITIAL_CHECKLIST_INPUTS)
    setChecklistBuilt(false)
    setScreen('landing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleChecklistChange(partial: Partial<ChecklistInputs>) {
    setChecklistInputs(prev => ({ ...prev, ...partial }))
  }

  const scoreResult = calculateScore(answers)

  if (screen === 'checklist') {
    if (!checklistBuilt) {
      return (
        <ChecklistIntake
          inputs={checklistInputs}
          onChange={handleChecklistChange}
          scoreNow={scoreResult.total}
          onSubmit={() => {
            setChecklistBuilt(true)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          onBack={() => setScreen('result')}
        />
      )
    }
    const checklistResult = buildChecklist(checklistInputs, scoreResult.total)
    return (
      <DocumentChecklist
        result={checklistResult}
        onBack={() => setChecklistBuilt(false)}
        onRestart={handleRestart}
      />
    )
  }

  if (screen === 'wizard') {
    return (
      <Wizard
        answers={answers}
        onChange={handleAnswerChange}
        onComplete={handleComplete}
        onBack={() => {
          setAnswers(INITIAL_ANSWERS)
          setScreen('landing')
        }}
        scoreResult={scoreResult}
      />
    )
  }

  if (screen === 'result') {
    return (
      <>
        <Result
          answers={answers}
          scoreResult={scoreResult}
          onRestart={handleRestart}
          onViewChecklist={() => {
            setChecklistBuilt(false)
            setScreen('checklist')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
        <PrOverview />
        <Footer />
      </>
    )
  }

  // Landing
  return (
    <>
      <Hero onStart={() => {
        document.getElementById('track-select')?.scrollIntoView({ behavior: 'smooth' })
      }} />
      <TrackSelect onSelect={handleTrackSelect} />
      <PrOverview />
      <Footer />
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white/60 py-10 px-4 mt-0">
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <p className="text-xs leading-relaxed">
          This calculator is an <strong className="text-white/80">unofficial tool</strong> for
          informational purposes only. Point allocations are based on the official MOJ point
          calculation table (
          <a
            href="https://www.moj.go.jp/isa/content/001398888.xls"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 underline hover:text-white"
          >
            official MOJ Excel
          </a>
          ). Always confirm your eligibility with the&nbsp;
          <a
            href="https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 underline hover:text-white"
          >
            Immigration Services Agency of Japan
          </a>.
        </p>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Japan PR Points Checker. Not affiliated with any government body.
        </p>
      </div>
    </footer>
  )
}
