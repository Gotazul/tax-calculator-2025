import type { TaxInput, TaxResult, TvaStatus } from "./types"
import {
  COTISATIONS_RATES,
  CFP_RATES,
  ACRE_REDUCTION,
  VERSEMENT_LIBERATOIRE_RATES,
  TVA_THRESHOLDS,
  REVENUE_THRESHOLDS,
} from "./constants"

function annualize(revenue: number, period: TaxInput["period"]): number {
  if (period === "monthly") return revenue * 12
  if (period === "quarterly") return revenue * 4
  return revenue
}

function computeTvaStatus(annualRevenue: number, activityType: TaxInput["activityType"]): TvaStatus {
  const { normal, tolerance } = TVA_THRESHOLDS[activityType]

  if (annualRevenue <= normal) {
    return {
      isSubjectToTva: false,
      threshold: normal,
      toleranceThreshold: tolerance,
      message: `Franchise en base de TVA applicable (CA ≤ ${normal.toLocaleString("fr-FR")} €).`,
    }
  }

  if (tolerance !== null && annualRevenue <= tolerance) {
    return {
      isSubjectToTva: false,
      threshold: normal,
      toleranceThreshold: tolerance,
      message: `CA entre ${normal.toLocaleString("fr-FR")} € et ${tolerance.toLocaleString("fr-FR")} € : franchise maintenue pour l'année en cours, TVA obligatoire dès l'année suivante.`,
    }
  }

  return {
    isSubjectToTva: true,
    threshold: normal,
    toleranceThreshold: tolerance,
    message: `Seuil de franchise TVA dépassé. Vous devez facturer la TVA.`,
  }
}

export function calculateTaxes(input: TaxInput): TaxResult {
  const { revenue, activityType, isAcre, hasVersementLiberatoire, purchases, period } = input

  const annualizedRevenue = annualize(revenue, period)

  // ─── Cotisations sociales ─────────────────────────────────────────────────
  const baseRate = COTISATIONS_RATES[activityType]
  const cotisationsRate = isAcre ? baseRate * (1 - ACRE_REDUCTION) : baseRate
  const cotisationsSociales = (cotisationsRate / 100) * revenue

  // ─── CFP ──────────────────────────────────────────────────────────────────
  const cfpRate = CFP_RATES[activityType]
  const cfp = (cfpRate / 100) * annualize(revenue, period) // CFP = annuel
  const cfpForPeriod = period === "annual" ? cfp : period === "quarterly" ? cfp / 4 : cfp / 12

  // ─── Versement libératoire ────────────────────────────────────────────────
  let versementLiberatoire: number | null = null
  let versementLiberatoireRate: number | null = null
  if (hasVersementLiberatoire) {
    versementLiberatoireRate = VERSEMENT_LIBERATOIRE_RATES[activityType]
    versementLiberatoire = (versementLiberatoireRate / 100) * revenue
  }

  // ─── Achats / déductions TVA ──────────────────────────────────────────────
  const purchasesHT = purchases.reduce((sum, p) => sum + p.amountHT, 0)
  const purchasesTVA = purchases.reduce((sum, p) => sum + (p.amountHT * p.tvaRate) / 100, 0)

  // ─── TVA collectée (si assujetti) ─────────────────────────────────────────
  const tvaStatus = computeTvaStatus(annualizedRevenue, activityType)
  let tvaCollected = 0
  let tvaDeductible = 0
  let tvaSolde = 0

  if (tvaStatus.isSubjectToTva) {
    // TVA collectée sur le CA HT (on considère le CA saisi comme HT dans ce cas)
    tvaCollected = revenue * 0.2 // taux standard par défaut
    tvaDeductible = purchasesTVA
    tvaSolde = tvaCollected - tvaDeductible
  }

  // ─── Totaux ───────────────────────────────────────────────────────────────
  const totalCharges =
    cotisationsSociales +
    cfpForPeriod +
    (versementLiberatoire ?? 0) +
    Math.max(0, tvaSolde)

  const netIncome = revenue - totalCharges

  // ─── Détail pédagogique ───────────────────────────────────────────────────
  const details = [
    {
      label: `Cotisations sociales${isAcre ? " (ACRE −50%)" : ""}`,
      rate: cotisationsRate,
      amount: cotisationsSociales,
    },
    {
      label: "CFP (formation professionnelle)",
      rate: cfpRate,
      amount: cfpForPeriod,
    },
    ...(versementLiberatoire !== null
      ? [
          {
            label: "Versement libératoire IR",
            rate: versementLiberatoireRate!,
            amount: versementLiberatoire,
          },
        ]
      : []),
    ...(tvaStatus.isSubjectToTva && tvaSolde > 0
      ? [
          {
            label: "TVA à reverser (collectée − déductible)",
            rate: 0,
            amount: tvaSolde,
          },
        ]
      : []),
  ]

  return {
    revenue,
    annualizedRevenue,
    cotisationsSociales,
    cotisationsSocialesRate: cotisationsRate,
    cfp: cfpForPeriod,
    cfpRate,
    versementLiberatoire,
    versementLiberatoireRate,
    totalCharges,
    netIncome,
    tvaStatus,
    tvaCollected,
    tvaDeductible,
    tvaSolde,
    purchasesHT,
    purchasesTVA,
    acreApplied: isAcre,
    isOverTvaThreshold: tvaStatus.isSubjectToTva,
    isOverRevenueThreshold: annualizedRevenue > REVENUE_THRESHOLDS[activityType],
    details,
  }
}
