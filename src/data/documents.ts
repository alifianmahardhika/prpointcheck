// Document checklist data model — filterable objects rather than hardcoded per-route lists.
// Keeps the checklist maintainable as ISA requirements change; see prpointcheck-document-checklist-plan.md

import type { HealthInsuranceType, ResidenceStatus } from '../types'

export type RouteId = 'app4_1_a' | 'app4_2_a' | 'app4_1_i' | 'app4_2_i' | 'standard'

export const ROUTE_INFO: Record<RouteId, { label: string; base: string; isPointsRoute: boolean }> = {
  app4_1_a: { label: 'Application 4-(1)-ア', base: 'HSP / Designated Activities base set', isPointsRoute: true },
  app4_2_a: { label: 'Application 4-(2)-ア', base: 'HSP / Designated Activities base set', isPointsRoute: true },
  app4_1_i: { label: 'Application 4-(1)-イ', base: 'Application 1/2/3 base set for your status', isPointsRoute: true },
  app4_2_i: { label: 'Application 4-(2)-イ', base: 'Application 1/2/3 base set for your status', isPointsRoute: true },
  standard: { label: 'Standard route (Application 1/2/3)', base: 'Application 1/2/3 base set for your status', isPointsRoute: false },
}

export const RESIDENCE_STATUS_LABELS: Record<ResidenceStatus, string> = {
  work: 'Work-related (Engineer/Specialist, Skilled Labor, etc.)',
  hsp_designated: 'HSP or Designated Activities',
  spouse_jp_pr: 'Spouse of Japanese national or PR holder',
  ltr: 'Long-Term Resident',
  family_stay: 'Family Stay',
}

/** Statuses in which the resident-tax lookback is reduced from 5 years to 3 under a points route. */
const TAX_LOOKBACK_REDUCTION_STATUSES: ResidenceStatus[] = ['work', 'spouse_jp_pr', 'ltr']

export function determineRoute(
  status: ResidenceStatus | null,
  scoreNow: number,
  lookbackTier: 'none' | '80_1yr' | '70_3yr' | null
): RouteId {
  if (!status) return 'standard'

  if (status === 'hsp_designated') {
    if (scoreNow >= 80) return 'app4_1_a'
    if (scoreNow >= 70) return 'app4_2_a'
    return 'standard'
  }

  if (scoreNow >= 80 && lookbackTier === '80_1yr') return 'app4_1_i'
  if (scoreNow >= 70 && (lookbackTier === '80_1yr' || lookbackTier === '70_3yr')) return 'app4_2_i'
  return 'standard'
}

export type DocCategory = 'base' | 'tax' | 'pension' | 'points' | 'identity' | 'guarantor'
export type DocSource =
  | 'municipal_office'
  | 'tax_office'
  | 'pension_office'
  | 'insurer'
  | 'employer'
  | 'university'
  | 'bank'
  | 'self'
  | 'applicant_possession'

export const SOURCE_LABELS: Record<DocSource, string> = {
  municipal_office: 'Municipal office',
  tax_office: 'Tax office',
  pension_office: 'Pension office',
  insurer: 'Health insurer',
  employer: 'Employer / HR',
  university: 'University',
  bank: 'Bank',
  self: 'Prepared by you',
  applicant_possession: 'Already in your possession',
}

/** Suggested acquisition order — longest lead time first, so slow requests go out early. */
export const SOURCE_LEAD_ORDER: DocSource[] = [
  'pension_office',
  'university',
  'employer',
  'insurer',
  'bank',
  'municipal_office',
  'tax_office',
  'self',
  'applicant_possession',
]

export interface OnlineOption {
  available: boolean
  notes?: string
}

export interface PersonFacts {
  role: 'applicant' | 'dependent'
  status: ResidenceStatus
  hasIndependentIncome: boolean
}

export interface ChecklistContext {
  route: RouteId
  status: ResidenceStatus
  isPointsRoute: boolean
  payrollDeducted: boolean
  healthInsuranceType: HealthInsuranceType | null
  insurerContinuity: boolean
  isBusinessOwner: boolean
  hasFamilyStayDependents: boolean
}

export interface DocumentDef {
  id: string
  label_en: string
  label_ja: string
  category: DocCategory
  source: DocSource
  appliesTo: Array<'applicant' | 'dependent'>
  /** Whether this document is required for a given person, given the overall checklist context. */
  requiredWhen: (ctx: ChecklistContext, person: PersonFacts) => boolean
  /** Optional per-document dynamic notes (e.g. health insurance format). */
  notesFor?: (ctx: ChecklistContext, person: PersonFacts) => string | undefined
  notes_en?: string
  officialUrl?: string
  onlineOption?: OnlineOption
  /** Reminder to redact sensitive fields (pension/insurer/insured-person ID numbers). */
  redactionWarning?: boolean
  /** Years of history this document must cover, if applicable. */
  lookbackYears?: (ctx: ChecklistContext, person: PersonFacts) => number | undefined
}

const ISA_APPLICATIONS_URL = 'https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00193.html'

export const DOCUMENTS: DocumentDef[] = [
  // ── Base documents ──────────────────────────────────────────────────────
  {
    id: 'application-form',
    label_en: 'Application form',
    label_ja: '申請書',
    category: 'base',
    source: 'self',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: () => true,
    notes_en: 'Each family member files a separate application form.',
  },
  {
    id: 'photo',
    label_en: 'Photo',
    label_ja: '写真',
    category: 'base',
    source: 'self',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: () => true,
    notes_en:
      'Photo exemption threshold changed in 2026 — now applies only under age 1 (previously under age 16). Check current age requirements.',
  },
  {
    id: 'reason-for-application',
    label_en: 'Reason for application (free format)',
    label_ja: '理由書',
    category: 'base',
    source: 'self',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: () => true,
    notes_en: 'Each family member writes their own reason for application.',
  },
  {
    id: 'certificate-of-residence',
    label_en: 'Certificate of residence',
    label_ja: '住民票',
    category: 'base',
    source: 'municipal_office',
    appliesTo: ['applicant'],
    requiredWhen: () => true,
    notes_en: 'Household-level document — one certificate covers all family members living together.',
    onlineOption: { available: false },
  },
  {
    id: 'proof-of-occupation',
    label_en: 'Proof of occupation',
    label_ja: '職業を証する文書',
    category: 'base',
    source: 'employer',
    appliesTo: ['applicant'],
    requiredWhen: () => true,
  },
  {
    id: 'proof-of-assets',
    label_en: 'Proof of assets',
    label_ja: '資産を証する文書',
    category: 'base',
    source: 'bank',
    appliesTo: ['applicant'],
    requiredWhen: () => true,
  },
  {
    id: 'passport-residence-card',
    label_en: 'Passport / residence card',
    label_ja: '旅券・在留カード',
    category: 'base',
    source: 'applicant_possession',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: () => true,
    notes_en: 'Presented at the counter, not submitted.',
  },
  {
    id: 'letter-of-guarantee',
    label_en: "Letter of guarantee + guarantor's ID",
    label_ja: '身元保証書・保証人の身分証明書',
    category: 'guarantor',
    source: 'self',
    appliesTo: ['applicant'],
    requiredWhen: () => true,
  },
  {
    id: 'letter-of-acknowledgment',
    label_en: 'Letter of acknowledgment',
    label_ja: '了解書',
    category: 'base',
    source: 'self',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: () => true,
  },

  // ── Tax documents ────────────────────────────────────────────────────────
  {
    id: 'resident-tax-cert',
    label_en: 'Resident tax certificates (tax assessment + tax payment)',
    label_ja: '住民税の課税証明書・納税証明書',
    category: 'tax',
    source: 'municipal_office',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.role === 'applicant' || person.hasIndependentIncome,
    lookbackYears: (ctx, person) => {
      const reduced = ctx.isPointsRoute && TAX_LOOKBACK_REDUCTION_STATUSES.includes(person.status)
      return reduced ? 3 : 5
    },
    notesFor: (ctx, person) => {
      if (ctx.hasFamilyStayDependents && person.role === 'applicant') {
        return 'Recommended: request 5 years even if you technically qualify for 3. Your records are also submitted as part of your Family Stay dependents’ applications, where the 5-year rule applies — requesting 5 years once avoids a second trip.'
      }
      return undefined
    },
    onlineOption: { available: false, notes: 'Convenience-store issuance possible with My Number Card, but typically only the most recent year — multi-year requests usually need the counter or mail.' },
  },
  {
    id: 'proof-of-timely-payment',
    label_en: 'Proof of timely tax payment',
    label_ja: '納税の証明（納期限内納付）',
    category: 'tax',
    source: 'municipal_office',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (ctx, person) => (person.role === 'applicant' || person.hasIndependentIncome) && !ctx.payrollDeducted,
    notes_en: 'Only needed for periods not covered by payroll deduction (特別徴収). Not required if your resident tax was payroll-deducted for the entire lookback period.',
  },
  {
    id: 'national-tax-cert-3',
    label_en: 'National tax payment certificate (その3)',
    label_ja: '納税証明書（その3）',
    category: 'tax',
    source: 'tax_office',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.role === 'applicant' || person.hasIndependentIncome,
    notes_en: 'Must cover all 5 tax categories together; no date range specification needed.',
    onlineOption: { available: true, notes: 'Available via e-Tax with a My Number Card — ¥370 vs ¥400 at the counter, per item/year. Requires prior e-Tax registration; there is a dedicated PR-application request flow.' },
  },
  {
    id: 'supplementary-income-proof',
    label_en: 'Supplementary income proof',
    label_ja: '所得を補足する書類',
    category: 'tax',
    source: 'employer',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.role === 'applicant' || person.hasIndependentIncome,
  },

  // ── Pension & health insurance ───────────────────────────────────────────
  {
    id: 'pension-payment-record',
    label_en: 'Pension payment record',
    label_ja: '年金保険料領収証書等',
    category: 'pension',
    source: 'pension_office',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.role === 'applicant' || person.hasIndependentIncome,
    lookbackYears: () => 2,
    notes_en: 'Multiple acceptable formats. Full-period mailed records can take ~2 months to arrive — request early.',
    onlineOption: { available: true, notes: 'Nenkin Net can produce printouts immediately; full mailed records take significantly longer.' },
    redactionWarning: true,
  },
  {
    id: 'health-insurance-proof',
    label_en: 'Health insurance enrollment proof',
    label_ja: '健康保険被保険者証等',
    category: 'pension',
    source: 'insurer',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.role === 'applicant' || person.hasIndependentIncome,
    lookbackYears: () => 2,
    notesFor: (ctx) => {
      const parts: string[] = []
      if (ctx.healthInsuranceType === 'physical_card') parts.push('Physical card still valid → submit a copy of the card for all household members.')
      else if (ctx.healthInsuranceType === 'mynaportal') parts.push('マイナ保険証 → submit a Mynaportal screenshot showing 資格取得年月日 (qualification acquisition date), dated within 3 months.')
      else if (ctx.healthInsuranceType === 'kakunin_shou') parts.push('Neither physical card nor マイナ保険証 → submit a copy of your 資格確認証.')
      if (!ctx.insurerContinuity) parts.push('You changed employer/insurer within the 2-year window — cover both periods, not just your current insurer.')
      return parts.length ? parts.join(' ') : undefined
    },
    onlineOption: { available: true, notes: 'Available via Mynaportal if using マイナ保険証.' },
    redactionWarning: true,
  },
  {
    id: 'business-owner-supplement',
    label_en: 'Business-owner supplement documents',
    label_ja: '事業主に関する追加書類',
    category: 'pension',
    source: 'self',
    appliesTo: ['applicant'],
    requiredWhen: (ctx) => ctx.isBusinessOwner,
  },

  // ── Points-specific ──────────────────────────────────────────────────────
  {
    id: 'points-table-current',
    label_en: 'Points calculation table — current',
    label_ja: 'ポイント計算表（現時点）',
    category: 'points',
    source: 'self',
    appliesTo: ['applicant'],
    requiredWhen: (ctx) => ctx.isPointsRoute,
    officialUrl: 'https://www.moj.go.jp/isa/content/001398888.xls',
  },
  {
    id: 'points-table-lookback',
    label_en: 'Points calculation table — lookback date',
    label_ja: 'ポイント計算表（基準日）',
    category: 'points',
    source: 'self',
    appliesTo: ['applicant'],
    requiredWhen: (ctx) => ctx.route === 'app4_1_i' || ctx.route === 'app4_2_i',
    notesFor: (ctx) => (ctx.route === 'app4_1_i' ? 'Covers the 1-year-ago lookback date.' : ctx.route === 'app4_2_i' ? 'Covers the 3-years-ago lookback date.' : undefined),
    officialUrl: 'https://www.moj.go.jp/isa/content/001398888.xls',
  },
  {
    id: 'points-supporting-evidence',
    label_en: 'Supporting evidence per claimed point category',
    label_ja: '各ポイント項目の疎明資料',
    category: 'points',
    source: 'self',
    appliesTo: ['applicant'],
    requiredWhen: (ctx) => ctx.isPointsRoute,
    notes_en: 'One piece of evidence per point category you claimed (education, career, salary, achievements, licenses, bonuses, etc.).',
  },

  // ── Identity / relationship ──────────────────────────────────────────────
  {
    id: 'identity-relationship-docs',
    label_en: 'Marriage certificate / birth certificate / family register',
    label_ja: '婚姻証明書・出生証明書・戸籍謄本',
    category: 'identity',
    source: 'applicant_possession',
    appliesTo: ['applicant', 'dependent'],
    requiredWhen: (_ctx, person) => person.status === 'family_stay',
    notes_en: 'Proves the family relationship to the main applicant.',
  },
]

export interface OfficialLink {
  id: string
  label: string
  url: string
  appliesTo: (ctx: ChecklistContext, hasDependents: boolean) => boolean
  audience: 'applicant' | 'household'
}

export const OFFICIAL_CHECKLIST_LINKS: OfficialLink[] = [
  {
    id: 'work-status-checklist',
    label: 'Work-status document checklist (self-verification)',
    url: ISA_APPLICATIONS_URL,
    appliesTo: (ctx) => ['work', 'hsp_designated', 'spouse_jp_pr', 'ltr'].includes(ctx.status),
    audience: 'household',
  },
  {
    id: 'family-stay-checklist',
    label: 'Family Stay document checklist (self-verification)',
    url: ISA_APPLICATIONS_URL,
    appliesTo: (ctx, hasDependents) => ctx.status === 'family_stay' || hasDependents,
    audience: 'household',
  },
  {
    id: 'points-route-checklist',
    label: 'Points-route document checklist (self-verification)',
    url: ISA_APPLICATIONS_URL,
    appliesTo: (ctx) => ctx.isPointsRoute,
    audience: 'household',
  },
  {
    id: 'eligibility-self-check',
    label: 'Eligibility self-check sheet',
    url: 'https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html',
    appliesTo: () => true,
    audience: 'applicant',
  },
]
