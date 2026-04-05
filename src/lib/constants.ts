import type { ActivityType } from "./types"

// ─── Cotisations sociales 2025 ────────────────────────────────────────────────
export const COTISATIONS_RATES: Record<ActivityType, number> = {
  bic_vente: 12.3,
  bic_services: 21.2,
  bnc_liberal_non_reglemente: 24.6,   // Taux 2025 (25.6% en 2026)
  bnc_liberal_reglemente_cipav: 23.2, // Augmenté depuis juillet 2024
}

// ─── CFP (Formation professionnelle) ─────────────────────────────────────────
export const CFP_RATES: Record<ActivityType, number> = {
  bic_vente: 0.1,
  bic_services: 0.3,
  bnc_liberal_non_reglemente: 0.2,
  bnc_liberal_reglemente_cipav: 0.2,
}

// ─── ACRE : réduction de 50% la première année (jusqu'au 30 juin 2026) ───────
export const ACRE_REDUCTION = 0.5

// ─── Versement libératoire (impôt sur le revenu) ─────────────────────────────
export const VERSEMENT_LIBERATOIRE_RATES: Record<ActivityType, number> = {
  bic_vente: 1.0,
  bic_services: 1.7,
  bnc_liberal_non_reglemente: 2.2,
  bnc_liberal_reglemente_cipav: 2.2,
}

// ─── TVA franchise en base 2025 ──────────────────────────────────────────────
export const TVA_THRESHOLD_MARCHANDISES = 85_000
export const TVA_THRESHOLD_SERVICES = 37_500
export const TVA_TOLERANCE_MARCHANDISES = 93_500
// Pas de seuil de tolérance supérieur pour les services en 2025

export const TVA_THRESHOLDS: Record<ActivityType, { normal: number; tolerance: number | null }> = {
  bic_vente: { normal: TVA_THRESHOLD_MARCHANDISES, tolerance: TVA_TOLERANCE_MARCHANDISES },
  bic_services: { normal: TVA_THRESHOLD_SERVICES, tolerance: null },
  bnc_liberal_non_reglemente: { normal: TVA_THRESHOLD_SERVICES, tolerance: null },
  bnc_liberal_reglemente_cipav: { normal: TVA_THRESHOLD_SERVICES, tolerance: null },
}

// ─── Seuils de chiffre d'affaires pour le régime micro ───────────────────────
export const REVENUE_THRESHOLDS: Record<ActivityType, number> = {
  bic_vente: 176_200,
  bic_services: 72_600,
  bnc_liberal_non_reglemente: 72_600,
  bnc_liberal_reglemente_cipav: 72_600,
}

// ─── Libellés des types d'activité ───────────────────────────────────────────
export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  bic_vente: "BIC – Vente de marchandises / Hébergement",
  bic_services: "BIC – Prestations de services commerciales / artisanales",
  bnc_liberal_non_reglemente: "BNC – Profession libérale non réglementée",
  bnc_liberal_reglemente_cipav: "BNC – Profession libérale réglementée (CIPAV)",
}

// ─── Taux de TVA disponibles ──────────────────────────────────────────────────
export const TVA_RATES = [
  { value: 20, label: "20% – Taux normal" },
  { value: 10, label: "10% – Taux intermédiaire" },
  { value: 5.5, label: "5,5% – Taux réduit" },
  { value: 2.1, label: "2,1% – Taux particulier" },
  { value: 0, label: "0% – Exonéré" },
] as const
