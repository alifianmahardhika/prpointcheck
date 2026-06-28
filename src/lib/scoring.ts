// Pure scoring engine — no UI dependencies
// Implements the official MOJ point calculation tables from https://www.moj.go.jp/isa/content/001398888.xls

import type { Answers } from '../types'
import {
  EDU_POINTS_A, EDU_POINTS_B, EDU_POINTS_C,
  CAREER_POINTS_A, CAREER_POINTS_B, CAREER_POINTS_C,
  SALARY_MATRIX_AB, SALARY_POINTS_C,
  AGE_POINTS,
  RESEARCH_POINTS_A, RESEARCH_POINTS_B,
  LICENSE_POINTS_B,
  POSITION_POINTS_C,
  BONUS_POINTS,
  THRESHOLD_ELIGIBLE, THRESHOLD_FAST_PR,
} from '../data/points'
import type { AgeBracket, SalaryRangeAB, SalaryRangeC } from '../types'

export interface ScoreBreakdown {
  education: number
  career: number
  salary: number
  age: number
  research: number
  license: number
  position: number
  bonuses: number
}

export interface ScoreResult {
  breakdown: ScoreBreakdown
  total: number
  /** true when salary < ¥3M for tracks b/c (disqualifying regardless of points) */
  isBlocked: boolean
  blockReason?: string
  /** eligibility tier */
  tier: 'fast_pr' | 'eligible' | 'not_yet' | 'blocked'
  /** points needed to reach next threshold (null if already at max tier) */
  pointsToNextThreshold: number | null
  nextThresholdLabel: string | null
}

export function calculateScore(answers: Answers): ScoreResult {
  const track = answers.track
  if (!track) return emptyResult()

  // ── Education ──────────────────────────────────────────────────────────────
  const eduTable = track === 'a' ? EDU_POINTS_A : track === 'b' ? EDU_POINTS_B : EDU_POINTS_C
  let education = eduTable[answers.degree ?? 'none'] ?? 0
  if (answers.multipleDegrees) education += 5

  // ── Career ─────────────────────────────────────────────────────────────────
  const careerTable = track === 'a' ? CAREER_POINTS_A : track === 'b' ? CAREER_POINTS_B : CAREER_POINTS_C
  const career = careerTable[answers.careerYears ?? 'under3'] ?? 0

  // ── Salary + blocked check ─────────────────────────────────────────────────
  let salary = 0
  let isBlocked = false
  let blockReason: string | undefined

  const salaryKey = answers.salary

  if (track === 'c') {
    salary = SALARY_POINTS_C[salaryKey as SalaryRangeC] ?? 0
    if (salaryKey === 'under3') {
      isBlocked = true
      blockReason = 'Annual salary must exceed ¥3,000,000 to qualify for this track.'
    }
  } else {
    // tracks a & b use the age-bracketed matrix
    const age = answers.ageBracket as AgeBracket | null
    if (age && salaryKey) {
      const ageRow = SALARY_MATRIX_AB[age]
      salary = ageRow[salaryKey as SalaryRangeAB] ?? 0
    }
    if (track === 'b' && salaryKey === 'under3') {
      isBlocked = true
      blockReason = 'Annual salary must exceed ¥3,000,000 to qualify for this track.'
    }
  }

  // ── Age ────────────────────────────────────────────────────────────────────
  // Age points only apply to tracks a & b
  let age = 0
  if (track !== 'c' && answers.ageBracket) {
    age = AGE_POINTS[answers.ageBracket] ?? 0
  }

  // ── Research achievements ──────────────────────────────────────────────────
  let research = 0
  if (track === 'a' || track === 'b') {
    const count = [
      answers.achievementPatent,
      answers.achievementFund,
      answers.achievementPapers,
      answers.achievementOther,
    ].filter(Boolean).length

    if (track === 'a') {
      if (count >= 2) research = RESEARCH_POINTS_A.twoPlus  // 25
      else if (count === 1) research = RESEARCH_POINTS_A.one  // 20
    } else {
      // track b: any qualifying achievement = 15 (section max)
      if (count >= 1) research = RESEARCH_POINTS_B  // 15
    }
  }

  // ── License ────────────────────────────────────────────────────────────────
  const license = track === 'b'
    ? (LICENSE_POINTS_B[answers.licenseCount ?? 'none'] ?? 0)
    : 0

  // ── Position ───────────────────────────────────────────────────────────────
  const position = track === 'c'
    ? (POSITION_POINTS_C[answers.position ?? 'none'] ?? 0)
    : 0

  // ── Bonuses ────────────────────────────────────────────────────────────────
  let bonuses = 0

  if (answers.bonusInnovation) {
    bonuses += BONUS_POINTS.innovation
    if (answers.bonusInnovationSME) bonuses += BONUS_POINTS.innovationSME
  }
  if (answers.bonusLocalGov) bonuses += BONUS_POINTS.localGov
  if (answers.bonusSMEResearch) bonuses += BONUS_POINTS.smeResearch
  if (answers.bonusForeignQual) bonuses += BONUS_POINTS.foreignQual
  if (answers.bonusJapanUni) bonuses += BONUS_POINTS.japanUni

  // Japanese language: N1 (15) OR N2 if not already claiming japanUni or N1
  if (answers.bonusJapaneseN1) {
    bonuses += BONUS_POINTS.japaneseN1
  } else if (answers.bonusJapaneseN2 && !answers.bonusJapanUni) {
    bonuses += BONUS_POINTS.japaneseN2
  }

  if (answers.bonusGrowthField) bonuses += BONUS_POINTS.growthField
  if (answers.bonusTopUniversity) bonuses += BONUS_POINTS.topUniversity
  if (answers.bonusJICA) bonuses += BONUS_POINTS.jica

  // Track-specific bonuses
  if (track === 'c' && answers.bonusInvestment100M) bonuses += BONUS_POINTS.investment100M
  if ((track === 'b' || track === 'c') && answers.bonusInvestmentMgmt) bonuses += BONUS_POINTS.investmentMgmt

  // ── Total & tier ───────────────────────────────────────────────────────────
  const total = education + career + salary + age + research + license + position + bonuses

  let tier: ScoreResult['tier']
  let pointsToNextThreshold: number | null = null
  let nextThresholdLabel: string | null = null

  if (isBlocked) {
    tier = 'blocked'
  } else if (total >= THRESHOLD_FAST_PR) {
    tier = 'fast_pr'
  } else if (total >= THRESHOLD_ELIGIBLE) {
    tier = 'eligible'
    pointsToNextThreshold = THRESHOLD_FAST_PR - total
    nextThresholdLabel = '80 pts (PR in 1 year)'
  } else {
    tier = 'not_yet'
    pointsToNextThreshold = THRESHOLD_ELIGIBLE - total
    nextThresholdLabel = '70 pts (eligible)'
  }

  return {
    breakdown: { education, career, salary, age, research, license, position, bonuses },
    total,
    isBlocked,
    blockReason,
    tier,
    pointsToNextThreshold,
    nextThresholdLabel,
  }
}

function emptyResult(): ScoreResult {
  return {
    breakdown: { education: 0, career: 0, salary: 0, age: 0, research: 0, license: 0, position: 0, bonuses: 0 },
    total: 0,
    isBlocked: false,
    tier: 'not_yet',
    pointsToNextThreshold: THRESHOLD_ELIGIBLE,
    nextThresholdLabel: '70 pts (eligible)',
  }
}

/** Returns the salary points that would apply for a given age + salary combination */
export function getSalaryPoints(
  ageBracket: AgeBracket | null,
  salaryRange: SalaryRangeAB | null
): number {
  if (!ageBracket || !salaryRange) return 0
  return SALARY_MATRIX_AB[ageBracket][salaryRange] ?? 0
}
