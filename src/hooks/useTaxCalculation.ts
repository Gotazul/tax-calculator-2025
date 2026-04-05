import { useState, useMemo } from "react"
import type { TaxInput, Purchase, ActivityType, TvaRate } from "@/lib/types"
import { calculateTaxes } from "@/lib/tax-calculator"
import { parseAmount } from "@/lib/utils"

const DEFAULT_INPUT: TaxInput = {
  revenue: 0,
  activityType: "bic_services",
  isAcre: false,
  hasVersementLiberatoire: false,
  purchases: [],
  period: "annual",
}

export function useTaxCalculation() {
  const [revenueRaw, setRevenueRaw] = useState("")
  const [activityType, setActivityType] = useState<ActivityType>("bic_services")
  const [isAcre, setIsAcre] = useState(false)
  const [hasVersementLiberatoire, setHasVersementLiberatoire] = useState(false)
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [period, setPeriod] = useState<TaxInput["period"]>("annual")

  const input: TaxInput = useMemo(
    () => ({
      revenue: parseAmount(revenueRaw),
      activityType,
      isAcre,
      hasVersementLiberatoire,
      purchases,
      period,
    }),
    [revenueRaw, activityType, isAcre, hasVersementLiberatoire, purchases, period]
  )

  const result = useMemo(() => {
    if (input.revenue <= 0) return null
    return calculateTaxes(input)
  }, [input])

  function addPurchase(description: string, amountHT: number, tvaRate: TvaRate) {
    const purchase: Purchase = {
      id: crypto.randomUUID(),
      description,
      amountHT,
      tvaRate,
    }
    setPurchases((prev) => [...prev, purchase])
  }

  function removePurchase(id: string) {
    setPurchases((prev) => prev.filter((p) => p.id !== id))
  }

  function reset() {
    setRevenueRaw("")
    setActivityType(DEFAULT_INPUT.activityType)
    setIsAcre(DEFAULT_INPUT.isAcre)
    setHasVersementLiberatoire(DEFAULT_INPUT.hasVersementLiberatoire)
    setPurchases(DEFAULT_INPUT.purchases)
    setPeriod(DEFAULT_INPUT.period)
  }

  return {
    revenueRaw,
    setRevenueRaw,
    activityType,
    setActivityType,
    isAcre,
    setIsAcre,
    hasVersementLiberatoire,
    setHasVersementLiberatoire,
    purchases,
    addPurchase,
    removePurchase,
    period,
    setPeriod,
    result,
    reset,
  }
}
