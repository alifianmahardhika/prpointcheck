import type { ScoreResult } from '../lib/scoring'
import { THRESHOLD_ELIGIBLE, THRESHOLD_FAST_PR } from '../data/points'

interface ScoreBarProps {
  scoreResult: ScoreResult
}

export default function ScoreBar({ scoreResult }: ScoreBarProps) {
  const { total, tier } = scoreResult
  const MAX_DISPLAY = 110
  const pct = Math.min((total / MAX_DISPLAY) * 100, 100)
  const pct70 = (THRESHOLD_ELIGIBLE / MAX_DISPLAY) * 100
  const pct80 = (THRESHOLD_FAST_PR / MAX_DISPLAY) * 100

  const barColor =
    tier === 'blocked' ? 'bg-amber-DEFAULT' :
    tier === 'fast_pr' ? 'bg-red-DEFAULT' :
    tier === 'eligible' ? 'bg-green-DEFAULT' :
    'bg-blue-DEFAULT'

  const label =
    tier === 'blocked' ? '⚠ Salary requirement not met' :
    tier === 'fast_pr' ? 'PR in 1 year' :
    tier === 'eligible' ? 'PR in 3 years' :
    scoreResult.pointsToNextThreshold !== null
      ? `${scoreResult.pointsToNextThreshold} more to ${THRESHOLD_ELIGIBLE}`
      : 'Not yet eligible'

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border shadow-bar">
      <div className="max-w-2xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Score number */}
          <div className="flex-shrink-0 text-center min-w-[56px]">
            <div className={`score-num text-2xl font-medium leading-none ${
              tier === 'blocked' ? 'text-amber-DEFAULT' :
              tier === 'fast_pr' ? 'text-red-DEFAULT' :
              tier === 'eligible' ? 'text-green-DEFAULT' :
              'text-ink'
            }`}>
              {total}
            </div>
            <div className="text-[10px] text-ink/40 font-body mt-0.5">pts</div>
          </div>

          {/* Progress bar + label */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-xs font-body font-medium ${
                tier === 'blocked' ? 'text-amber-DEFAULT' :
                tier === 'fast_pr' ? 'text-red-DEFAULT' :
                tier === 'eligible' ? 'text-green-DEFAULT' :
                'text-ink-2'
              }`}>
                {label}
              </span>
              <div className="flex items-center gap-2 text-[10px] text-ink/40 font-body">
                <span>70</span>
                <span>80</span>
              </div>
            </div>

            {/* Track */}
            <div className="relative h-2 rounded-full bg-ground overflow-hidden">
              {/* Fill */}
              <div
                className={`absolute left-0 top-0 h-full rounded-full transition-all duration-300 ${barColor}`}
                style={{ width: `${pct}%` }}
              />
              {/* 70 marker */}
              <div
                className="absolute top-0 h-full w-[1.5px] bg-ink/20"
                style={{ left: `${pct70}%` }}
              />
              {/* 80 marker */}
              <div
                className="absolute top-0 h-full w-[1.5px] bg-ink/20"
                style={{ left: `${pct80}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
