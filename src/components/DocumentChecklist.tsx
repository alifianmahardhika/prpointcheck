import { useState } from 'react'
import type { ChecklistResult } from '../lib/checklist'
import { ROUTE_INFO, SOURCE_LABELS, RESIDENCE_STATUS_LABELS } from '../data/documents'

interface Props {
  result: ChecklistResult
  onBack: () => void
  onRestart: () => void
}

type ViewTab = 'person' | 'source' | 'links'

const CATEGORY_LABELS: Record<string, string> = {
  base: 'Base',
  tax: 'Tax',
  pension: 'Pension & insurance',
  points: 'Points route',
  identity: 'Identity / relationship',
  guarantor: 'Guarantor',
}

export default function DocumentChecklist({ result, onBack, onRestart }: Props) {
  const [tab, setTab] = useState<ViewTab>('person')
  const routeInfo = ROUTE_INFO[result.route]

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
            <div className="font-display font-semibold text-ink text-sm">{routeInfo.label}</div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Route inheritance banner */}
        <div className="rounded-xl bg-blue-light border border-blue/20 p-4 text-sm font-body text-ink leading-relaxed">
          <strong className="font-display text-blue-DEFAULT">{routeInfo.label}</strong> inherits its base document
          set from {routeInfo.base}
          {routeInfo.isPointsRoute ? ', then applies points-route overrides (reduced tax lookback, extra points evidence).' : '.'}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 rounded-xl bg-surface-2 p-1">
          {(
            [
              ['person', 'By person'],
              ['source', 'By source'],
              ['links', 'Official links'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setTab(value)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-display font-semibold transition-colors ${
                tab === value ? 'bg-surface text-ink shadow-card' : 'text-ink-2'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'person' && <ByPersonView result={result} />}
        {tab === 'source' && <BySourceView result={result} />}
        {tab === 'links' && <OfficialLinksView result={result} />}

        {/* Disclaimer */}
        <div className="rounded-xl bg-surface border border-border p-4 text-xs text-ink/50 font-body leading-relaxed space-y-2">
          <p>
            This checklist is an <strong className="text-ink/70">unofficial estimate</strong> based on published ISA
            requirements. It isn't legal advice, and ISA can request additional materials during review. Run the
            official self-check sheets before filing.
          </p>
          <p>
            <strong className="text-ink/70">Certificate freshness:</strong> Japan-issued certificates generally must
            be dated within 3 months of submission. Don't gather documents too early — that's a common failure mode.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pb-8">
          <button onClick={onRestart} className="btn-ghost flex-1 py-4">
            Start over
          </button>
        </div>
      </div>
    </div>
  )
}

function ByPersonView({ result }: { result: ChecklistResult }) {
  return (
    <div className="space-y-4">
      {result.byPerson.map(pc => (
        <details key={pc.person.id} open className="card overflow-hidden">
          <summary className="px-4 py-3.5 cursor-pointer font-display font-semibold text-ink text-sm bg-surface-2 flex items-center justify-between">
            <span>{pc.person.name}</span>
            <span className="text-xs font-body text-ink/40 font-normal">
              {RESIDENCE_STATUS_LABELS[pc.person.status]} · {pc.documents.length} docs
            </span>
          </summary>
          <div className="divide-y divide-border">
            {pc.documents.map(doc => (
              <DocumentRow key={doc.def.id} doc={doc} />
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}

function BySourceView({ result }: { result: ChecklistResult }) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-ink/50 font-body">
        Ordered by lead time — request the slowest documents first.
      </p>
      {result.bySource.map((group, i) => (
        <details key={group.source} open={i < 3} className="card overflow-hidden">
          <summary className="px-4 py-3.5 cursor-pointer font-display font-semibold text-ink text-sm bg-surface-2 flex items-center justify-between">
            <span>
              {i + 1}. {SOURCE_LABELS[group.source]}
            </span>
            <span className="text-xs font-body text-ink/40 font-normal">{group.entries.length} docs</span>
          </summary>
          <div className="divide-y divide-border">
            {group.entries.map(({ person, doc }) => (
              <DocumentRow key={`${person.id}-${doc.def.id}`} doc={doc} personName={person.name} />
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}

function OfficialLinksView({ result }: { result: ChecklistResult }) {
  return (
    <div className="card divide-y divide-border overflow-hidden">
      {result.officialLinks.map(link => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-surface-2 transition-colors"
        >
          <div>
            <div className="font-display font-semibold text-ink text-sm">{link.label}</div>
            <div className="text-xs text-ink/40 font-body mt-0.5">
              {link.audience === 'applicant' ? 'For the main applicant only' : 'For the household'}
            </div>
          </div>
          <span className="text-blue-DEFAULT text-sm flex-shrink-0">↗</span>
        </a>
      ))}
    </div>
  )
}

function DocumentRow({ doc, personName }: { doc: ChecklistResult['byPerson'][number]['documents'][number]; personName?: string }) {
  return (
    <div className="px-4 py-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-display font-semibold text-ink text-sm leading-snug">{doc.def.label_en}</div>
          <div className="text-sm text-ink-2 font-body mt-0.5">{doc.def.label_ja}</div>
        </div>
        <span className="flex-shrink-0 text-[10px] font-mono uppercase tracking-wide text-ink/40 bg-surface-2 rounded-full px-2 py-1">
          {CATEGORY_LABELS[doc.def.category]}
        </span>
      </div>

      {personName && <div className="text-xs text-ink/40 font-body mt-1">{personName}</div>}

      {doc.lookbackYears && (
        <div className="text-xs text-ink/50 font-body mt-1">Covers the last {doc.lookbackYears} years</div>
      )}

      {doc.note && <div className="text-xs text-ink-2 font-body mt-1.5 leading-relaxed">{doc.note}</div>}

      {doc.def.redactionWarning && (
        <div className="mt-2 rounded-lg bg-amber-light border border-amber-DEFAULT/30 px-3 py-2 text-xs text-amber-DEFAULT font-body">
          ⚠ Black out pension/insurer/insured-person ID numbers before submitting.
        </div>
      )}

      {doc.def.onlineOption?.available && (
        <div className="mt-1.5 text-xs text-green-DEFAULT font-body">
          ✓ Online option available{doc.def.onlineOption.notes ? ` — ${doc.def.onlineOption.notes}` : ''}
        </div>
      )}
      {doc.def.onlineOption && !doc.def.onlineOption.available && doc.def.onlineOption.notes && (
        <div className="mt-1.5 text-xs text-ink/40 font-body">{doc.def.onlineOption.notes}</div>
      )}

      {doc.def.officialUrl && (
        <a
          href={doc.def.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-1.5 text-xs text-blue-DEFAULT underline font-body"
        >
          Official source ↗
        </a>
      )}
    </div>
  )
}
