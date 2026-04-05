import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { formatCurrency, formatPercent } from "@/lib/utils"
import { ACTIVITY_LABELS, REVENUE_THRESHOLDS } from "@/lib/constants"
import type { TaxResult } from "@/lib/types"
import { TrendingDown, AlertTriangle, CheckCircle, Euro } from "lucide-react"

interface TaxResultsProps {
  result: TaxResult
  activityType: keyof typeof ACTIVITY_LABELS
  period: "monthly" | "quarterly" | "annual"
}

function ResultRow({ label, amount, rate, highlight = false }: {
  label: string
  amount: number
  rate?: number
  highlight?: boolean
}) {
  return (
    <div className={`flex items-center justify-between py-2 ${highlight ? "font-semibold" : ""}`}>
      <div className="flex items-center gap-2">
        <span className={highlight ? "text-foreground" : "text-muted-foreground text-sm"}>
          {label}
        </span>
        {rate !== undefined && (
          <Badge variant="outline" className="text-xs">
            {formatPercent(rate)}
          </Badge>
        )}
      </div>
      <span className={`tabular-nums ${highlight ? "text-destructive" : "text-sm"}`}>
        −{formatCurrency(amount)}
      </span>
    </div>
  )
}

export function TaxResults({ result, activityType, period }: TaxResultsProps) {
  const threshold = REVENUE_THRESHOLDS[activityType]
  const revenueRatio = Math.min((result.annualizedRevenue / threshold) * 100, 100)
  const periodLabel = period === "monthly" ? "mois" : period === "quarterly" ? "trimestre" : "an"

  return (
    <div className="space-y-4">
      {/* Alertes */}
      {result.isOverRevenueThreshold && (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-amber-800 text-sm">Seuil de CA dépassé</p>
            <p className="text-xs text-amber-700 mt-1">
              Votre CA annualisé ({formatCurrency(result.annualizedRevenue)}) dépasse le seuil du régime micro ({formatCurrency(threshold)}). Vous risquez de basculer vers le régime réel.
            </p>
          </div>
        </div>
      )}

      {result.isOverTvaThreshold && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-red-800 text-sm">Assujettissement à la TVA</p>
            <p className="text-xs text-red-700 mt-1">{result.tvaStatus.message}</p>
          </div>
        </div>
      )}

      {!result.isOverTvaThreshold && (
        <div className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
          <p className="text-xs text-green-700">{result.tvaStatus.message}</p>
        </div>
      )}

      {/* Résumé principal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Euro className="h-5 w-5 text-primary" />
            Résultats pour ce {periodLabel}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center justify-between py-2">
            <span className="font-medium">Chiffre d'affaires</span>
            <span className="font-semibold tabular-nums text-green-700">
              +{formatCurrency(result.revenue)}
            </span>
          </div>

          <Separator />

          {result.details.map((detail, i) => (
            <ResultRow
              key={i}
              label={detail.label}
              amount={detail.amount}
              rate={detail.rate > 0 ? detail.rate : undefined}
            />
          ))}

          <Separator />

          <div className="flex items-center justify-between py-3">
            <span className="text-lg font-bold">Revenu net estimé</span>
            <span className={`text-lg font-bold tabular-nums ${result.netIncome >= 0 ? "text-green-700" : "text-red-600"}`}>
              {formatCurrency(result.netIncome)}
            </span>
          </div>

          <div className="rounded-md bg-muted p-3 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taux global de charges</span>
              <span className="font-medium">
                {result.revenue > 0
                  ? formatPercent((result.totalCharges / result.revenue) * 100)
                  : "—"}
              </span>
            </div>
            {period !== "annual" && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CA annualisé (projection)</span>
                <span className="font-medium tabular-nums">{formatCurrency(result.annualizedRevenue)}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Jauge de CA */}
      <Card>
        <CardContent className="pt-5 space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium flex items-center gap-1">
              <TrendingDown className="h-4 w-4" />
              Utilisation du plafond annuel
            </span>
            <span className="tabular-nums font-semibold">
              {formatCurrency(result.annualizedRevenue)} / {formatCurrency(threshold)}
            </span>
          </div>
          <Progress
            value={revenueRatio}
            className={revenueRatio > 90 ? "[&>div]:bg-destructive" : revenueRatio > 70 ? "[&>div]:bg-amber-500" : ""}
          />
          <p className="text-xs text-muted-foreground text-right">
            {(100 - revenueRatio).toFixed(1)}% de marge restante
          </p>
        </CardContent>
      </Card>

      {/* Détails achats si TVA */}
      {result.isOverTvaThreshold && result.purchasesHT > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">TVA – Déductions sur achats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">TVA collectée (CA HT × 20%)</span>
              <span className="tabular-nums">{formatCurrency(result.tvaCollected)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">TVA déductible (achats)</span>
              <span className="tabular-nums text-green-700">−{formatCurrency(result.tvaDeductible)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>TVA à reverser à l'État</span>
              <span className="tabular-nums text-destructive">{formatCurrency(Math.max(0, result.tvaSolde))}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
