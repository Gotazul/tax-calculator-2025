export type ActivityType =
  | "bic_vente"
  | "bic_services"
  | "bnc_liberal_non_reglemente"
  | "bnc_liberal_reglemente_cipav"

export type TvaRate = 0 | 2.1 | 5.5 | 10 | 20

export interface Purchase {
  id: string
  description: string
  amountHT: number
  tvaRate: TvaRate
}

export interface TaxInput {
  revenue: number
  activityType: ActivityType
  isAcre: boolean
  hasVersementLiberatoire: boolean
  purchases: Purchase[]
  period: "monthly" | "quarterly" | "annual"
}

export interface CotisationDetail {
  label: string
  rate: number
  amount: number
}

export interface TaxResult {
  revenue: number
  annualizedRevenue: number
  cotisationsSociales: number
  cotisationsSocialesRate: number
  cfp: number
  cfpRate: number
  versementLiberatoire: number | null
  versementLiberatoireRate: number | null
  totalCharges: number
  netIncome: number
  tvaStatus: TvaStatus
  tvaCollected: number
  tvaDeductible: number
  tvaSolde: number
  purchasesHT: number
  purchasesTVA: number
  acreApplied: boolean
  isOverTvaThreshold: boolean
  isOverRevenueThreshold: boolean
  details: CotisationDetail[]
}

export interface TvaStatus {
  isSubjectToTva: boolean
  threshold: number
  toleranceThreshold: number | null
  message: string
}
