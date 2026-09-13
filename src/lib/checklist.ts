// Filters the document data model against user inputs to build a personalized checklist.

import type { ChecklistInputs, DependentInfo, ResidenceStatus } from '../types'
import {
  DOCUMENTS,
  OFFICIAL_CHECKLIST_LINKS,
  SOURCE_LEAD_ORDER,
  determineRoute,
  type ChecklistContext,
  type DocumentDef,
  type DocSource,
  type OfficialLink,
  type PersonFacts,
  type RouteId,
} from '../data/documents'

export interface ChecklistPerson {
  id: string
  name: string
  role: 'applicant' | 'dependent'
  status: ResidenceStatus
}

export interface RequiredDocument {
  def: DocumentDef
  lookbackYears?: number
  note?: string
}

export interface PersonChecklist {
  person: ChecklistPerson
  documents: RequiredDocument[]
}

export interface SourceGroup {
  source: DocSource
  entries: Array<{ person: ChecklistPerson; doc: RequiredDocument }>
}

export interface ChecklistResult {
  route: RouteId
  context: ChecklistContext
  byPerson: PersonChecklist[]
  bySource: SourceGroup[]
  officialLinks: OfficialLink[]
}

export function buildChecklist(inputs: ChecklistInputs, scoreNow: number): ChecklistResult {
  const status = inputs.residenceStatus
  const route = determineRoute(status, scoreNow, inputs.lookbackTier)

  const hasFamilyStayDependents = inputs.dependents.some(d => d.status === 'family_stay')

  const context: ChecklistContext = {
    route,
    status: status ?? 'work',
    isPointsRoute: route !== 'standard',
    payrollDeducted: inputs.payrollDeducted,
    healthInsuranceType: inputs.healthInsuranceType,
    insurerContinuity: inputs.insurerContinuity,
    isBusinessOwner: inputs.isBusinessOwner,
    hasFamilyStayDependents,
  }

  const people: ChecklistPerson[] = [
    { id: 'applicant', name: 'You (main applicant)', role: 'applicant', status: context.status },
    ...inputs.dependents.map(dependentToPerson),
  ]

  const byPerson: PersonChecklist[] = people.map(person => ({
    person,
    documents: requiredDocsForPerson(context, person, inputs.dependents),
  }))

  const bySource = groupBySource(byPerson)
  const officialLinks = OFFICIAL_CHECKLIST_LINKS.filter(link =>
    link.appliesTo(context, inputs.dependents.length > 0)
  )

  return { route, context, byPerson, bySource, officialLinks }
}

function dependentToPerson(dep: DependentInfo): ChecklistPerson {
  return { id: dep.id, name: dep.name || 'Dependent', role: 'dependent', status: dep.status }
}

function requiredDocsForPerson(
  ctx: ChecklistContext,
  person: ChecklistPerson,
  dependents: DependentInfo[]
): RequiredDocument[] {
  const facts: PersonFacts = {
    role: person.role,
    status: person.status,
    hasIndependentIncome:
      person.role === 'applicant'
        ? true
        : dependents.find(d => d.id === person.id)?.hasIndependentIncome ?? false,
  }

  return DOCUMENTS.filter(
    def => def.appliesTo.includes(person.role) && def.requiredWhen(ctx, facts)
  ).map(def => ({
    def,
    lookbackYears: def.lookbackYears?.(ctx, facts),
    note: def.notesFor?.(ctx, facts) ?? def.notes_en,
  }))
}

function groupBySource(byPerson: PersonChecklist[]): SourceGroup[] {
  const map = new Map<DocSource, SourceGroup['entries']>()

  for (const pc of byPerson) {
    for (const doc of pc.documents) {
      const list = map.get(doc.def.source) ?? []
      list.push({ person: pc.person, doc })
      map.set(doc.def.source, list)
    }
  }

  return SOURCE_LEAD_ORDER.filter(s => map.has(s)).map(source => ({
    source,
    entries: map.get(source)!,
  }))
}
