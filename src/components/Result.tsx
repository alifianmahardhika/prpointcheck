import type { Answers } from '../types'
import type { ScoreResult, ScoreBreakdown } from '../lib/scoring'
import { TRACK_INFO } from '../data/points'

interface ResultProps {
  answers: Answers
  scoreResult: ScoreResult
  onRestart: () => void
  onViewChecklist: () => void
}

const BREAKDOWN_LABELS: Record<keyof ScoreBreakdown, string> = {
  education: 'Academic background',
  career: 'Professional career',
  salary: 'Annual salary',
  age: 'Age',
  research: 'Research achievements',
  license: 'Professional license',
  position: 'Position',
  bonuses: 'Bonus points',
}

export default function Result({ answers, scoreResult, onRestart, onViewChecklist }: ResultProps) {
  const { total, breakdown, tier, blockReason, pointsToNextThreshold, nextThresholdLabel } = scoreResult
  const track = answers.track!
  const trackInfo = TRACK_INFO[track]

  const eligible = tier === 'eligible' || tier === 'fast_pr'

  // Breakdown rows with non-zero or applicable items
  const breakdownKeys = Object.keys(breakdown) as (keyof ScoreBreakdown)[]
  const applicableKeys = breakdownKeys.filter(k => {
    if (k === 'age' && track === 'c') return false
    if (k === 'research' && track === 'c') return false
    if (k === 'license' && track !== 'b') return false
    if (k === 'position' && track !== 'c') return false
    return true
  })

  return (
    <div className="min-h-screen bg-ground">
      {/* Result header */}
      <div className={`px-4 pt-12 pb-10 text-center relative overflow-hidden ${
        tier === 'blocked' ? 'bg-amber-light' :
        eligible ? 'bg-ink' :
        'bg-surface-2'
      }`}>

        {/* Grid texture for dark bg */}
        {(eligible) && (
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        )}

        {/* Hanko / Seal — the aesthetic centerpiece */}
        <div className="relative flex justify-center mb-8">
          {tier === 'fast_pr' && <HankoSeal color="#C41E3A" line1="PR in" line2="1 Year" />}
          {tier === 'eligible' && <HankoSeal color="#1A7A45" line1="PR in" line2="3 Years" />}
          {tier === 'not_yet' && <HankoSeal color="#9CA3AF" line1="Not Yet" line2="Eligible" greyed />}
          {tier === 'blocked' && (
            <div className="w-32 h-32 rounded-full border-4 border-amber-DEFAULT flex flex-col items-center justify-center">
              <span className="text-3xl">⚠</span>
              <span className="text-xs font-display font-bold text-amber-DEFAULT mt-1">Blocked</span>
            </div>
          )}
        </div>

        {/* Score */}
        <div className={`score-num text-6xl font-medium mb-1 ${
          eligible ? 'text-white' :
          tier === 'blocked' ? 'text-amber-DEFAULT' :
          'text-ink'
        }`}>
          {total}
        </div>
        <div className={`text-sm font-body mb-4 ${
          eligible ? 'text-white/50' :
          'text-ink/40'
        }`}>
          points — HSP {trackInfo.code} ({trackInfo.name})
        </div>

        {/* Verdict */}
        {tier === 'fast_pr' && (
          <div className="relative">
            <div className="text-white/90 font-display text-xl font-bold">
              Eligible for permanent residence
            </div>
            <div className="text-red-DEFAULT/80 font-body text-sm mt-1.5">
              80+ points · You can apply for PR after <strong>1 year</strong> as an HSP
            </div>
          </div>
        )}
        {tier === 'eligible' && (
          <div className="relative">
            <div className="text-white/90 font-display text-xl font-bold">
              Eligible for permanent residence
            </div>
            <div className="text-white/50 font-body text-sm mt-1.5">
              70+ points · You can apply for PR after <strong>3 years</strong> as an HSP
            </div>
            {pointsToNextThreshold !== null && (
              <div className="mt-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs text-white/60 font-body">
                {pointsToNextThreshold} more points → PR in 1 year
              </div>
            )}
          </div>
        )}
        {tier === 'not_yet' && (
          <div>
            <div className="text-ink font-display text-xl font-bold">Not yet eligible</div>
            {pointsToNextThreshold !== null && (
              <div className="text-ink-2 font-body text-sm mt-1.5">
                You need <strong>{pointsToNextThreshold} more points</strong> to reach {nextThresholdLabel}
              </div>
            )}
          </div>
        )}
        {tier === 'blocked' && (
          <div>
            <div className="text-amber-DEFAULT font-display text-xl font-bold">Salary requirement not met</div>
            {blockReason && (
              <div className="text-amber-DEFAULT/80 font-body text-sm mt-1.5 max-w-xs mx-auto">{blockReason}</div>
            )}
          </div>
        )}
      </div>

      {/* Points breakdown */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="font-display text-base font-semibold text-ink mb-4">Points breakdown</h2>
        <div className="card overflow-hidden">
          {applicableKeys.map((key, i) => {
            const pts = breakdown[key]
            return (
              <div
                key={key}
                className={`flex items-center justify-between px-4 py-3.5 ${
                  i < applicableKeys.length - 1 ? 'border-b border-border' : ''
                } ${pts > 0 ? '' : 'opacity-50'}`}
              >
                <span className="font-body text-sm text-ink-2">{BREAKDOWN_LABELS[key]}</span>
                <span className={`score-num text-sm font-medium ${pts > 0 ? 'text-blue-DEFAULT' : 'text-ink/30'}`}>
                  {pts > 0 ? `+${pts}` : '—'}
                </span>
              </div>
            )
          })}
          {/* Total */}
          <div className={`flex items-center justify-between px-4 py-4 mt-0 ${
            tier === 'blocked' ? 'bg-amber-light' :
            eligible ? 'bg-blue-light' :
            'bg-surface-2'
          }`}>
            <span className="font-display font-semibold text-ink text-sm">Total</span>
            <span className={`score-num text-xl font-medium ${
              tier === 'blocked' ? 'text-amber-DEFAULT' :
              eligible ? 'text-blue-DEFAULT' :
              'text-ink'
            }`}>{total}</span>
          </div>
        </div>

        {/* What to do next */}
        <div className="mt-8 space-y-3">
          <h2 className="font-display text-base font-semibold text-ink">What this means</h2>
          {tier === 'fast_pr' && (
            <div className="rounded-xl bg-red-light border border-red/20 p-4 text-sm font-body text-ink leading-relaxed">
              <strong className="font-display text-red-DEFAULT">80+ points: accelerated route.</strong>{' '}
              You can apply to be recognized as a Highly Skilled Professional and then apply for
              permanent residence after just <strong>1 year</strong> of HSP status — down from the standard 10 years.
            </div>
          )}
          {tier === 'eligible' && (
            <div className="rounded-xl bg-green-light border border-green/20 p-4 text-sm font-body text-ink leading-relaxed">
              <strong className="font-display text-green-DEFAULT">70+ points: fast-track eligible.</strong>{' '}
              You can apply to be recognized as a Highly Skilled Professional and then apply for
              permanent residence after <strong>3 years</strong> of HSP status.
            </div>
          )}
          {tier === 'not_yet' && pointsToNextThreshold !== null && (
            <div className="rounded-xl bg-blue-light border border-blue/20 p-4 text-sm font-body text-ink leading-relaxed">
              <strong className="font-display text-blue-DEFAULT">
                {pointsToNextThreshold} more points needed.
              </strong>{' '}
              Review the bonuses section — improving Japanese language skills, working at a growth-field
              company, or qualifying at a higher salary level are common ways to add points.
            </div>
          )}
          {tier === 'blocked' && (
            <div className="rounded-xl bg-amber-light border border-amber-DEFAULT/30 p-4 text-sm font-body text-ink leading-relaxed">
              <strong className="font-display text-amber-DEFAULT">Salary requirement not met.</strong>{' '}
              Tracks (i)(b) and (i)(c) require an annual salary strictly exceeding ¥3,000,000.
              If your salary increases above this threshold, recalculate to see if you qualify.
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-6 rounded-xl bg-surface border border-border p-4 text-xs text-ink/50 font-body leading-relaxed">
          This result is an <strong className="text-ink/70">unofficial estimate</strong> based on the MOJ point
          calculation table (
          <a
            href="https://www.moj.go.jp/isa/content/001398888.xls"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-DEFAULT underline"
          >
            official MOJ Excel
          </a>
          ). The actual determination is made by the Immigration Services Agency.{' '}
          <a
            href="https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-DEFAULT underline"
          >
            Verify with ISA →
          </a>
        </div>

        {/* Document checklist CTA */}
        <div className="mt-8 rounded-xl bg-blue-light border border-blue/20 p-4">
          <div className="font-display font-semibold text-ink text-sm">What do I actually need to submit?</div>
          <p className="text-sm text-ink-2 font-body mt-1 leading-relaxed">
            Get a personalized document checklist based on your route, residence status, and any dependents applying with you.
          </p>
          <button onClick={onViewChecklist} className="btn-primary w-full py-3.5 mt-3">
            Build my document checklist
          </button>
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button onClick={onRestart} className="btn-primary flex-1 py-4">
            Check again
          </button>
          <a
            href="https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex-1 py-4 text-center"
          >
            Official ISA page ↗
          </a>
        </div>
      </div>
    </div>
  )
}

// The aesthetic centerpiece: CSS-drawn inkan (official seal)
interface HankoProps {
  color: string
  line1: string
  line2: string
  greyed?: boolean
}

function HankoSeal({ color, line1, line2, greyed = false }: HankoProps) {
  return (
    <div
      className={`w-32 h-32 rounded-full flex flex-col items-center justify-center relative ${
        greyed ? '' : ''
      }`}
      style={{
        border: `4px solid ${color}`,
        boxShadow: greyed ? 'none' : `0 0 0 1.5px ${color}40, inset 0 0 0 4px ${color}15`,
        animation: greyed ? 'none' : 'stampIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        transform: 'rotate(-4deg)',
      }}
    >
      {/* Inner ring */}
      <div
        className="absolute inset-2 rounded-full"
        style={{ border: `1px solid ${color}50` }}
      />

      <span
        className="font-display font-bold text-sm leading-none z-10"
        style={{ color, textShadow: greyed ? 'none' : `0 0 12px ${color}30` }}
      >
        {line1}
      </span>
      <span
        className="font-display font-extrabold text-xl leading-tight z-10 mt-0.5"
        style={{ color, textShadow: greyed ? 'none' : `0 0 12px ${color}30` }}
      >
        {line2}
      </span>
    </div>
  )
}
