// Highly Skilled Professional activity categories
export type Track = 'a' | 'b' | 'c'

export type AgeBracket = 'under30' | '30to34' | '35to39' | '40plus'

// Salary range keys for tracks a & b (age-bracketed matrix)
export type SalaryRangeAB =
  | 'under3'
  | '3to4'
  | '4to5'
  | '5to6'
  | '6to7'
  | '7to8'
  | '8to9'
  | '9to10'
  | '10plus'

// Salary range keys for track c (flat scale, no age dependency)
export type SalaryRangeC =
  | 'under3'
  | '3to10'
  | '10to15'
  | '15to20'
  | '20to25'
  | '25to30'
  | '30plus'

export type DegreeA = 'doctorate' | 'masters' | 'bachelor' | 'none'
export type DegreeBC = 'doctorate' | 'mba_mot' | 'masters' | 'bachelor' | 'none'

export interface Answers {
  track: Track | null

  // Education
  degree: string | null // DegreeA or DegreeBC depending on track
  multipleDegrees: boolean

  // Career
  careerYears: '10plus' | '7plus' | '5plus' | '3plus' | 'under3' | null

  // Salary + Age
  ageBracket: AgeBracket | null // not used for track c
  salary: string | null // SalaryRangeAB or SalaryRangeC

  // Research achievements (tracks a & b)
  achievementPatent: boolean
  achievementFund: boolean
  achievementPapers: boolean
  achievementOther: boolean

  // License (track b only)
  licenseCount: 'none' | 'one' | 'twoplus' | null

  // Position (track c only)
  position: 'rep_director' | 'board_member' | 'none' | null

  // Shared bonuses
  bonusInnovation: boolean
  bonusInnovationSME: boolean // stacks with bonusInnovation
  bonusLocalGov: boolean
  bonusSMEResearch: boolean
  bonusForeignQual: boolean
  bonusJapanUni: boolean
  bonusJapaneseN1: boolean
  bonusJapaneseN2: boolean // exclusive with bonusJapanUni and bonusJapaneseN1
  bonusGrowthField: boolean
  bonusTopUniversity: boolean
  bonusJICA: boolean

  // Track-specific bonuses
  bonusInvestment100M: boolean // track c only
  bonusInvestmentMgmt: boolean // tracks b & c
}

export const INITIAL_ANSWERS: Answers = {
  track: null,
  degree: null,
  multipleDegrees: false,
  careerYears: null,
  ageBracket: null,
  salary: null,
  achievementPatent: false,
  achievementFund: false,
  achievementPapers: false,
  achievementOther: false,
  licenseCount: null,
  position: null,
  bonusInnovation: false,
  bonusInnovationSME: false,
  bonusLocalGov: false,
  bonusSMEResearch: false,
  bonusForeignQual: false,
  bonusJapanUni: false,
  bonusJapaneseN1: false,
  bonusJapaneseN2: false,
  bonusGrowthField: false,
  bonusTopUniversity: false,
  bonusJICA: false,
  bonusInvestment100M: false,
  bonusInvestmentMgmt: false,
}

export type AppScreen = 'landing' | 'wizard' | 'result' | 'checklist'

// ─────────────────────────────────────────────────────────────────────────────
// Document checklist module
// ─────────────────────────────────────────────────────────────────────────────

export type ResidenceStatus =
  | 'work' // Engineer/Specialist, Skilled Labor, etc.
  | 'hsp_designated' // HSP or Designated Activities
  | 'spouse_jp_pr' // Spouse of Japanese national or PR
  | 'ltr' // Long-Term Resident
  | 'family_stay'

export type LookbackTier = '80_1yr' | '70_3yr' | 'none'

export type HealthInsuranceType = 'physical_card' | 'mynaportal' | 'kakunin_shou'

export interface DependentInfo {
  id: string
  name: string
  status: ResidenceStatus
  hasIndependentIncome: boolean
}

export interface ChecklistInputs {
  residenceStatus: ResidenceStatus | null
  lookbackTier: LookbackTier | null
  payrollDeducted: boolean
  healthInsuranceType: HealthInsuranceType | null
  insurerContinuity: boolean
  isBusinessOwner: boolean
  dependents: DependentInfo[]
}

export const INITIAL_CHECKLIST_INPUTS: ChecklistInputs = {
  residenceStatus: null,
  lookbackTier: null,
  payrollDeducted: false,
  healthInsuranceType: null,
  insurerContinuity: true,
  isBusinessOwner: false,
  dependents: [],
}
