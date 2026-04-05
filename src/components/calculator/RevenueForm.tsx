import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ACTIVITY_LABELS, REVENUE_THRESHOLDS } from "@/lib/constants"
import type { ActivityType } from "@/lib/types"
import { Calculator, Info } from "lucide-react"

interface RevenueFormProps {
  revenueRaw: string
  onRevenueChange: (value: string) => void
  activityType: ActivityType
  onActivityTypeChange: (value: ActivityType) => void
  period: "monthly" | "quarterly" | "annual"
  onPeriodChange: (value: "monthly" | "quarterly" | "annual") => void
  isAcre: boolean
  onAcreChange: (value: boolean) => void
  hasVersementLiberatoire: boolean
  onVersementLiberatoireChange: (value: boolean) => void
}

export function RevenueForm({
  revenueRaw,
  onRevenueChange,
  activityType,
  onActivityTypeChange,
  period,
  onPeriodChange,
  isAcre,
  onAcreChange,
  hasVersementLiberatoire,
  onVersementLiberatoireChange,
}: RevenueFormProps) {
  const threshold = REVENUE_THRESHOLDS[activityType]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Calculator className="h-5 w-5 text-primary" />
          Chiffre d'affaires
        </CardTitle>
        <CardDescription>
          Saisissez votre CA et configurez votre situation fiscale
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Activité */}
        <div className="space-y-2">
          <Label htmlFor="activity">Type d'activité</Label>
          <Select value={activityType} onValueChange={(v) => onActivityTypeChange(v as ActivityType)}>
            <SelectTrigger id="activity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.entries(ACTIVITY_LABELS) as [ActivityType, string][]).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Info className="h-3 w-3" />
            Seuil de chiffre d'affaires : {threshold.toLocaleString("fr-FR")} € / an
          </p>
        </div>

        {/* Période */}
        <div className="space-y-2">
          <Label htmlFor="period">Période du chiffre d'affaires</Label>
          <Select value={period} onValueChange={(v) => onPeriodChange(v as "monthly" | "quarterly" | "annual")}>
            <SelectTrigger id="period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Mensuel</SelectItem>
              <SelectItem value="quarterly">Trimestriel</SelectItem>
              <SelectItem value="annual">Annuel</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* CA */}
        <div className="space-y-2">
          <Label htmlFor="revenue">
            Chiffre d'affaires ({period === "monthly" ? "ce mois" : period === "quarterly" ? "ce trimestre" : "cette année"})
          </Label>
          <div className="relative">
            <Input
              id="revenue"
              type="text"
              inputMode="decimal"
              placeholder="ex. 5 000"
              value={revenueRaw}
              onChange={(e) => onRevenueChange(e.target.value)}
              className="pr-8"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              €
            </span>
          </div>
        </div>

        {/* Options fiscales */}
        <div className="space-y-3 pt-2 border-t">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Options fiscales
          </p>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="acre" className="cursor-pointer">
                Bénéficier de l'ACRE
              </Label>
              <p className="text-xs text-muted-foreground">
                Réduction de 50% des cotisations (1ère année, jusqu'au 30/06/2026)
              </p>
            </div>
            <div className="flex items-center gap-2">
              {isAcre && <Badge variant="success">Actif</Badge>}
              <Switch id="acre" checked={isAcre} onCheckedChange={onAcreChange} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="vfl" className="cursor-pointer">
                Versement libératoire de l'IR
              </Label>
              <p className="text-xs text-muted-foreground">
                Paiement de l'impôt sur le revenu avec les cotisations
              </p>
            </div>
            <div className="flex items-center gap-2">
              {hasVersementLiberatoire && <Badge variant="success">Actif</Badge>}
              <Switch
                id="vfl"
                checked={hasVersementLiberatoire}
                onCheckedChange={onVersementLiberatoireChange}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
