// Official MOJ point values extracted from https://www.moj.go.jp/isa/content/001398888.xls
// Point Calculation Table for Highly-Skilled Professional (HSP)
// Source: Immigration Services Agency of Japan

import type { AgeBracket, SalaryRangeAB, SalaryRangeC } from '../types'

// ─────────────────────────────────────────────────────────────────────────────
// TRACK (i)(a) — Advanced Academic Research Activity
// ─────────────────────────────────────────────────────────────────────────────

export const EDU_POINTS_A: Record<string, number> = {
  doctorate: 30,
  masters: 20,
  bachelor: 10,
  none: 0,
}

export const CAREER_POINTS_A: Record<string, number> = {
  '7plus': 15,
  '5plus': 10,
  '3plus': 5,
  under3: 0,
}

// Track (i)(a) & (i)(b): Annual salary points by age bracket
// "-" in original MOJ table = not applicable (0 pts, shown for context)
export const SALARY_MATRIX_AB: Record<AgeBracket, Partial<Record<SalaryRangeAB, number>>> = {
  under30: {
    '4to5': 10,
    '5to6': 15,
    '6to7': 20,
    '7to8': 25,
    '8to9': 30,
    '9to10': 35,
    '10plus': 40,
  },
  '30to34': {
    '5to6': 15,
    '6to7': 20,
    '7to8': 25,
    '8to9': 30,
    '9to10': 35,
    '10plus': 40,
  },
  '35to39': {
    '6to7': 20,
    '7to8': 25,
    '8to9': 30,
    '9to10': 35,
    '10plus': 40,
  },
  '40plus': {
    '8to9': 30,
    '9to10': 35,
    '10plus': 40,
  },
}

export const AGE_POINTS: Record<AgeBracket, number> = {
  under30: 15,
  '30to34': 10,
  '35to39': 5,
  '40plus': 0,
}

// Track (i)(a) research achievements:
// 1 qualifying category = 20 pts; 2 or more categories = 25 pts total
export const RESEARCH_POINTS_A = { one: 20, twoPlus: 25 }

// ─────────────────────────────────────────────────────────────────────────────
// TRACK (i)(b) — Advanced Specialized / Technical Activity
// ─────────────────────────────────────────────────────────────────────────────

export const EDU_POINTS_B: Record<string, number> = {
  doctorate: 30,
  mba_mot: 25,
  masters: 20,
  bachelor: 10,
  none: 0,
}

export const CAREER_POINTS_B: Record<string, number> = {
  '10plus': 20,
  '7plus': 15,
  '5plus': 10,
  '3plus': 5,
  under3: 0,
}

// Salary matrix same as (a): SALARY_MATRIX_AB

// Track (i)(b) research achievements: any qualifying category = 15 pts max
export const RESEARCH_POINTS_B = 15

export const LICENSE_POINTS_B: Record<string, number> = {
  none: 0,
  one: 5,
  twoplus: 10,
}

// ─────────────────────────────────────────────────────────────────────────────
// TRACK (i)(c) — Advanced Business Management Activity
// ─────────────────────────────────────────────────────────────────────────────

export const EDU_POINTS_C: Record<string, number> = {
  mba_mot: 25,
  doctorate: 20,
  masters: 20,
  bachelor: 10,
  none: 0,
}

export const CAREER_POINTS_C: Record<string, number> = {
  '10plus': 25,
  '7plus': 20,
  '5plus': 15,
  '3plus': 10,
  under3: 0,
}

// Track (i)(c) salary (NOT age-bracketed, different scale)
export const SALARY_POINTS_C: Record<SalaryRangeC, number> = {
  under3: 0,
  '3to10': 0,
  '10to15': 10,
  '15to20': 20,
  '20to25': 30,
  '25to30': 40,
  '30plus': 50,
}

export const POSITION_POINTS_C: Record<string, number> = {
  rep_director: 10,
  board_member: 5,
  none: 0,
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED BONUS ITEMS (all tracks unless noted)
// ─────────────────────────────────────────────────────────────────────────────

export const BONUS_POINTS = {
  innovation: 10,         // org receives financial support for innovation promotion
  innovationSME: 10,      // org is ALSO an SME (stacks with innovation)
  localGov: 10,           // org is local-gov't "target org" for accepting HSP workers
  smeResearch: 5,         // SME with R&D costs > 3% of revenue
  foreignQual: 5,         // foreign work qualification/award recognized by MOJ
  japanUni: 10,           // graduated from / completed course at Japanese university
  japaneseN1: 15,         // passed JLPT N1 or foreign university Japanese major
  japaneseN2: 10,         // passed JLPT N2 (excludes those with japanUni or N1)
  growthField: 10,        // working on advanced project in government growth field
  topUniversity: 10,      // graduated from QS/THE/ARWU top 300 or designated uni
  jica: 5,                // completed JICA Innovative Asia training (1yr+)
  investment100M: 5,      // personal ¥100M+ investment in JP business (track c only)
  investmentMgmt: 10,     // engaged in investment management business (tracks b & c)
} as const

// ─────────────────────────────────────────────────────────────────────────────
// LABELS
// ─────────────────────────────────────────────────────────────────────────────

export const SALARY_LABELS_AB: Record<SalaryRangeAB, string> = {
  under3: 'Under ¥3M',
  '3to4': '¥3M – ¥4M',
  '4to5': '¥4M – ¥5M',
  '5to6': '¥5M – ¥6M',
  '6to7': '¥6M – ¥7M',
  '7to8': '¥7M – ¥8M',
  '8to9': '¥8M – ¥9M',
  '9to10': '¥9M – ¥10M',
  '10plus': '¥10M or more',
}

export const SALARY_LABELS_C: Record<SalaryRangeC, string> = {
  under3: 'Under ¥3M',
  '3to10': '¥3M – ¥10M',
  '10to15': '¥10M – ¥15M',
  '15to20': '¥15M – ¥20M',
  '20to25': '¥20M – ¥25M',
  '25to30': '¥25M – ¥30M',
  '30plus': '¥30M or more',
}

export const AGE_LABELS: Record<AgeBracket, string> = {
  under30: '29 or under',
  '30to34': '30 – 34',
  '35to39': '35 – 39',
  '40plus': '40 or over',
}

export const TRACK_INFO = {
  a: {
    code: '(i)(a)',
    name: 'Academic Research',
    description: 'Researchers, professors, and research fellows engaged in academic or scientific work',
    icon: '🔬',
  },
  b: {
    code: '(i)(b)',
    name: 'Specialized / Technical',
    description: 'Engineers, IT specialists, scientists — including those on an engineer / specialist visa (技人国)',
    icon: '💡',
  },
  c: {
    code: '(i)(c)',
    name: 'Business Management',
    description: 'Executives, directors, and senior managers operating or managing a business in Japan',
    icon: '📊',
  },
} as const

// Eligibility thresholds
export const THRESHOLD_ELIGIBLE = 70
export const THRESHOLD_FAST_PR = 80
