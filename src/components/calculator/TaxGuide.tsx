import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { COTISATIONS_RATES, CFP_RATES, VERSEMENT_LIBERATOIRE_RATES, TVA_THRESHOLDS, REVENUE_THRESHOLDS, ACTIVITY_LABELS } from "@/lib/constants"
import type { ActivityType } from "@/lib/types"
import { BookOpen, Euro, Percent, AlertCircle } from "lucide-react"

const ACTIVITIES = Object.keys(ACTIVITY_LABELS) as ActivityType[]

export function TaxGuide() {
  return (
    <div className="space-y-4">
      {/* Cotisations sociales */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Percent className="h-4 w-4 text-primary" />
            Cotisations sociales 2025
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ACTIVITIES.map((type) => (
              <div key={type} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-muted-foreground flex-1 pr-4">
                  {ACTIVITY_LABELS[type]}
                </span>
                <Badge variant="secondary" className="tabular-nums shrink-0">
                  {COTISATIONS_RATES[type]}%
                </Badge>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 p-2 bg-muted rounded-md">
            Avec l'ACRE, ces taux sont réduits de 50% pendant la 1ère année d'activité (dispositif maintenu jusqu'au 30/06/2026).
          </p>
        </CardContent>
      </Card>

      {/* CFP */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            CFP – Formation professionnelle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ACTIVITIES.map((type) => (
              <div key={type} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-muted-foreground flex-1 pr-4">
                  {ACTIVITY_LABELS[type]}
                </span>
                <Badge variant="outline" className="tabular-nums shrink-0">
                  {CFP_RATES[type]}%
                </Badge>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Payé annuellement en novembre, calculé sur le CA annuel.
          </p>
        </CardContent>
      </Card>

      {/* Versement libératoire */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Euro className="h-4 w-4 text-primary" />
            Versement libératoire IR
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ACTIVITIES.map((type) => (
              <div key={type} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-muted-foreground flex-1 pr-4">
                  {ACTIVITY_LABELS[type]}
                </span>
                <Badge variant="secondary" className="tabular-nums shrink-0">
                  {VERSEMENT_LIBERATOIRE_RATES[type]}%
                </Badge>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 p-2 bg-muted rounded-md">
            Éligible si votre Revenu Fiscal de Référence N-2 est ≤ 28 797 € (personne seule, 2025).
          </p>
        </CardContent>
      </Card>

      {/* TVA */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertCircle className="h-4 w-4 text-primary" />
            Seuils TVA 2025
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {ACTIVITIES.map((type) => {
              const { normal, tolerance } = TVA_THRESHOLDS[type]
              return (
                <div key={type} className="py-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{ACTIVITY_LABELS[type]}</span>
                    <div className="flex gap-1.5 shrink-0 ml-2">
                      <Badge variant="outline">{normal.toLocaleString("fr-FR")} €</Badge>
                      {tolerance && (
                        <Badge variant="secondary">{tolerance.toLocaleString("fr-FR")} €</Badge>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <Separator />

          <div className="space-y-1.5">
            <p className="text-sm font-medium">Taux de TVA en France</p>
            {[
              { rate: "20%", label: "Taux normal (la plupart des biens et services)" },
              { rate: "10%", label: "Taux intermédiaire (restauration, transport…)" },
              { rate: "5,5%", label: "Taux réduit (livres, médicaments, alimentation…)" },
              { rate: "2,1%", label: "Taux particulier (presse, médicaments remboursables)" },
            ].map((item) => (
              <div key={item.rate} className="flex items-start gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="shrink-0 mt-0.5">{item.rate}</Badge>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Plafonds CA */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertCircle className="h-4 w-4 text-amber-500" />
            Plafonds chiffre d'affaires
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ACTIVITIES.map((type) => (
              <div key={type} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-muted-foreground flex-1 pr-4">
                  {ACTIVITY_LABELS[type]}
                </span>
                <Badge variant="warning" className="tabular-nums shrink-0">
                  {REVENUE_THRESHOLDS[type].toLocaleString("fr-FR")} €/an
                </Badge>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Au-delà de ces seuils, vous quittez le régime micro-entrepreneur.
          </p>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center px-2">
        Informations à titre indicatif – taux 2025 en vigueur. Consultez un expert-comptable pour votre situation personnelle.
      </p>
    </div>
  )
}
