# Feature Plan: Document Checklist Module

**For:** Japan PR Points Checker (HSP Eligibility Calculator)

## Summary

The app currently answers "do I qualify?" The natural next question is "what do I actually submit?" This feature turns a computed points result into a personalized, actionable document checklist — covering the applicant and any dependents.

The key insight: **required documents vary by application route, residence status, and family composition.** A generic checklist is close to useless; a filtered one is the product.

---

## 1. Route Determination

The app already computes a score. That score, plus two extra inputs, determines which official ISA document list applies.

**Additional inputs needed:**

| Input | Options | Why |
|---|---|---|
| Current residence status | Work-related (Engineer/Specialist, Skilled Labor, etc.) / HSP or Designated Activities / Spouse of Japanese national or PR / Long-Term Resident / Family Stay | Determines base document set and whether tax-record reductions apply |
| Points score at lookback date | 80+ as of 1 year ago / 70–79 as of 3 years ago / neither | Determines fast-track eligibility and which lookback evidence is needed |

**Routing logic:**

```
IF status is HSP or Designated Activities:
    IF score >= 80 now → Application 4-(1)-ア
    ELSE IF score >= 70 now → Application 4-(2)-ア
ELSE (any other status):
    IF score >= 80 now AND score >= 80 one year ago → Application 4-(1)-イ
    ELSE IF score >= 70 now AND score >= 70 three years ago → Application 4-(2)-イ
    ELSE → standard route (Application 1/2/3 by status), no points shortcut
```

**Important:** the points routes (Application 4-x) reference a base document set from Applications 1–3 depending on the applicant's status, then apply overrides. The UI should make this inheritance visible rather than presenting the points list as standalone.

---

## 2. Data Model

Represent each document as a filterable object rather than hardcoding lists per route. This keeps the checklist maintainable as ISA updates requirements.

```js
{
  id: "resident-tax-cert",
  label_en: "Resident tax certificates",
  label_ja: "住民税の課税証明書・納税証明書",
  category: "tax",            // base | tax | pension | points | identity | guarantor
  source: "municipal_office",  // municipal_office | tax_office | pension_office |
                               // insurer | employer | university | bank | self | applicant_possession
  appliesTo: ["applicant", "dependent"],
  requiredWhen: { /* predicate against user inputs */ },
  lookbackYears: { default: 5, overrides: [{ statuses: [...], years: 3 }] },
  notes_en: "...",
  officialUrl: "..."
}
```

**Why bilingual labels matter:** users interact with Japanese-language government counters and employer HR. Showing both the English name (to understand it) and the Japanese name (to request it) is a meaningful usability win — a user can point at the Japanese text at a municipal office window.

---

## 3. Document Categories

### Base documents (all applicants, all routes)
- Application form
- Photo (note: photo exemption threshold changed in 2026 — now applies only under age 1, previously under 16)
- Reason for application (理由書, free format)
- Certificate of residence (household-level — one document covers all family members)
- Proof of occupation
- Proof of assets
- Passport / residence card (presented, not submitted)
- Letter of guarantee + guarantor's ID
- Letter of acknowledgment (了解書)

### Tax documents — **the main route-dependent variable**
- Resident tax certificates (課税証明書・納税証明書)
- Proof of timely payment — *conditional: only needed for periods not payroll-deducted (特別徴収)*
- National tax certificate その3 — must cover all 5 tax categories; no date range needed
- Supplementary income proof

### Pension & health insurance (2 years, consistent across routes)
- Pension payment record — multiple acceptable formats
- Health insurance enrollment proof — **format depends on whether user has マイナ保険証**
- Business-owner supplement — *conditional*

### Points-specific (points routes only)
- Points calculation table — current
- Points calculation table — lookback date (1 or 3 years depending on route)
- Supporting evidence per claimed point category

### Identity/relationship (Family Stay applicants only)
- Marriage certificate / birth certificate / family register

---

## 4. Key Conditional Logic

These are the rules that make the checklist genuinely useful rather than a static list.

### 4a. Tax lookback period override

Points routes reduce the resident-tax requirement from 5 years to 3. **But the reduction is status-scoped**, not route-scoped — it names work-related status, spouse-of-Japanese-national, spouse-of-PR-holder, and Long-Term Resident. **Family Stay is not included.**

Consequence: in a family application, the main applicant may qualify for 3 years while dependents still need 5.

**Recommended UX:** show the technically-required minimum, but surface a "recommended: request 5 years" note when the household includes Family Stay dependents. Rationale: both the applicant's and the dependents' filings require income/tax materials for "the applicant **and** the person who supports them" — so the applicant's records get submitted as part of the dependents' applications too, where the 5-year rule governs. Requesting 5 years once avoids a second trip.

### 4b. Payroll deduction shortcut

If resident tax has been payroll-deducted (特別徴収) for the entire lookback period, the separate proof-of-timely-payment documents are not required.

**Ask:** "Has your resident tax been deducted from your salary for the entire period?" → if yes, suppress those line items.

### 4c. Health insurance format branching

Japan is transitioning from physical health insurance cards to My Number-linked coverage (マイナ保険証). Required proof differs:

- Physical card still valid → card copy (all household members)
- マイナ保険証 → Mynaportal screenshot showing 資格取得年月日, dated within 3 months
- Neither → 資格確認証 copy

**Also branch on insurer continuity:** if the user switched employers or insurers within the 2-year window, they should cover both periods, not just current. Continuous enrollment in the same employer-based plan simplifies this considerably.

### 4d. Privacy redaction reminder

Documents containing pension numbers, insurer numbers, or insured-person ID numbers must have those fields **blacked out** before submission. This is easy to miss and worth surfacing as an inline warning on the relevant items, not buried in a footnote.

### 4e. Dependents need their own filings

Dependents file separate applications — separate form, photo, 理由書 each. But:
- Household-level documents (certificate of residence) are shared
- A dependent with their **own** past income history needs their **own** tax/pension/insurance compliance records for that period
- A dependent with no income history needs only identity/relationship documents

**Ask:** "Has this dependent earned independent income in Japan in the past 5 years?" → branch accordingly. This is a commonly missed requirement worth prompting explicitly.

---

## 5. Output Views

Three views over the same filtered data set:

**By person** — one collapsible section per household member. Best for understanding "what do I personally need."

**By source/office** — grouped by where to obtain each document (municipal office, tax office, pension office, employer, university, bank). Best for actually running errands. Include a suggested ordering by lead time:
1. Longest lead time first — pension records (full-period records can take ~2 months to arrive by mail), university certificates
2. Employer requests — HR may need days to retrieve older payroll records
3. Same-day counter visits — municipal office, tax office

**Official checklist links** — ISA publishes its own self-verification spreadsheets, and *which one applies depends on status*: a work-status document checklist, a Family Stay document checklist, a points-route checklist, and an eligibility self-check sheet. Surface only the relevant ones. Note that the eligibility self-check is for the main applicant, not dependents.

---

## 6. Online vs In-Person Acquisition

Worth flagging per document, since it saves users trips:

| Document | Online option |
|---|---|
| National tax certificate その3 | Yes — via e-Tax with My Number Card. Cheaper than counter (¥370 vs ¥400 per item/year). Requires prior e-Tax registration. There's a dedicated PR-application request flow. |
| Pension record | Partially — Nenkin Net can produce printouts; full mailed records take significantly longer |
| Health insurance proof | Yes if using マイナ保険証 (Mynaportal) |
| Resident tax certificates | Convenience-store issuance possible with My Number Card, but **typically only the most recent year** — multi-year requests usually need counter or mail |
| Real estate registration certificate | Yes — online request available |

---

## 7. Implementation Notes

**Keep source-of-truth separate from presentation.** Requirements change (the 2026 photo-age change and the health insurance card transition are both recent examples). Store documents as data; render dynamically.

**Link to official pages per item, not just globally.** Users will want to verify, and ISA pages are the authority.

**Add a disclaimer.** The app computes an estimate against published criteria; it isn't legal advice, and ISA can request additional materials during review. Encourage users to run the official self-check sheets before filing.

**Consider a "why is this required?" expandable** per item. Understanding *why* a document is needed helps users spot when their situation differs from the assumed case.

**Certificate freshness:** Japan-issued certificates generally must be dated within 3 months of submission. If the app offers any planning/timeline feature, this constrains how early users should gather documents — a useful thing to warn about, since gathering too early is a real failure mode.

---

## 8. Suggested Build Order

1. Add the two routing inputs (status, lookback score) and implement route determination
2. Build the document data model with bilingual labels and conditional predicates
3. Implement the applicant-only checklist for the most common route
4. Add the by-source view with lead-time ordering
5. Add dependent handling (the household composition inputs + independent-income branching)
6. Layer in conditional refinements (payroll deduction, insurance format, redaction warnings)
7. Add official checklist links filtered by status
