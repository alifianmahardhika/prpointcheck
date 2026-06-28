export default function PrOverview() {
  return (
    <section className="bg-surface-2 border-t border-border px-4 py-14">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-display font-semibold tracking-widest text-ink/40 uppercase mb-2">
            Context
          </p>
          <h2 className="font-display text-2xl font-bold text-ink">
            Two paths to permanent residence
          </h2>
          <p className="text-sm text-ink-2 mt-2 font-body max-w-lg">
            Japan offers a fast-track route for Highly Skilled Professionals alongside the
            standard long-term residence route.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* HSP fast-track */}
          <div className="card p-5 border-l-4 border-l-red-DEFAULT">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-semibold text-red-DEFAULT bg-red-light px-2 py-0.5 rounded">
                HSP POINTS ROUTE
              </span>
            </div>
            <div className="font-display text-base font-bold text-ink mb-1">Fast-track</div>
            <ul className="space-y-2 text-sm font-body text-ink-2 mt-3">
              <li className="flex gap-2">
                <span className="text-red-DEFAULT mt-0.5 flex-shrink-0">→</span>
                <span>Reach 70 points to be recognized as an HSP</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-DEFAULT mt-0.5 flex-shrink-0">→</span>
                <span>Apply for PR after <strong>3 years</strong> with 70–79 points</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-DEFAULT mt-0.5 flex-shrink-0">→</span>
                <span>Apply for PR after just <strong>1 year</strong> with 80+ points</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-DEFAULT mt-0.5 flex-shrink-0">→</span>
                <span>Multiple other benefits: bring family, hire domestic workers, relax visa requirements</span>
              </li>
            </ul>
          </div>

          {/* Standard route */}
          <div className="card p-5 border-l-4 border-l-border">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-semibold text-ink/50 bg-surface-2 px-2 py-0.5 rounded border border-border">
                STANDARD ROUTE
              </span>
            </div>
            <div className="font-display text-base font-bold text-ink mb-1">Long-term residence</div>
            <ul className="space-y-2 text-sm font-body text-ink-2 mt-3">
              <li className="flex gap-2">
                <span className="text-ink/40 mt-0.5 flex-shrink-0">→</span>
                <span><strong>10 years</strong> of continuous residence in Japan</span>
              </li>
              <li className="flex gap-2">
                <span className="text-ink/40 mt-0.5 flex-shrink-0">→</span>
                <span>At least 5 of those years on a work or residential status</span>
              </li>
              <li className="flex gap-2">
                <span className="text-ink/40 mt-0.5 flex-shrink-0">→</span>
                <span>Good conduct and tax compliance required throughout</span>
              </li>
              <li className="flex gap-2">
                <span className="text-ink/40 mt-0.5 flex-shrink-0">→</span>
                <span>No points requirement — but the wait is much longer</span>
              </li>
            </ul>
          </div>
        </div>

        {/* HSP benefits */}
        <div className="mt-6 card p-5">
          <div className="font-display text-sm font-semibold text-ink mb-3">HSP status also gives you</div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-body text-ink-2">
            {[
              'Spouse can work in Japan',
              'Bring parents to Japan (conditions apply)',
              'Multiple permitted activities',
              '5-year residence period',
              'Priority immigration clearance',
              'Hire a domestic worker (conditions apply)',
            ].map(b => (
              <div key={b} className="flex gap-1.5">
                <span className="text-green-DEFAULT flex-shrink-0">✓</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Official link */}
        <div className="mt-6 text-center">
          <a
            href="https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-DEFAULT hover:text-blue-dark font-body underline"
          >
            Official ISA point calculation reference →
          </a>
        </div>
      </div>
    </section>
  )
}
