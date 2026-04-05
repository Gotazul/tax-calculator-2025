import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { formatCurrency } from "@/lib/utils"
import { TVA_RATES } from "@/lib/constants"
import type { Purchase, TvaRate } from "@/lib/types"
import { Plus, Trash2, ShoppingCart, Receipt } from "lucide-react"

interface PurchaseManagerProps {
  purchases: Purchase[]
  onAdd: (description: string, amountHT: number, tvaRate: TvaRate) => void
  onRemove: (id: string) => void
}

export function PurchaseManager({ purchases, onAdd, onRemove }: PurchaseManagerProps) {
  const [description, setDescription] = useState("")
  const [amountHTRaw, setAmountHTRaw] = useState("")
  const [tvaRate, setTvaRate] = useState<TvaRate>(20)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const amountHT = parseFloat(amountHTRaw.replace(",", "."))
    if (!description.trim() || isNaN(amountHT) || amountHT <= 0) return
    onAdd(description.trim(), amountHT, tvaRate)
    setDescription("")
    setAmountHTRaw("")
    setTvaRate(20)
  }

  const totalHT = purchases.reduce((s, p) => s + p.amountHT, 0)
  const totalTVA = purchases.reduce((s, p) => s + (p.amountHT * p.tvaRate) / 100, 0)
  const totalTTC = totalHT + totalTVA

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <ShoppingCart className="h-5 w-5 text-primary" />
          Achats professionnels
        </CardTitle>
        <CardDescription>
          Saisissez vos dépenses professionnelles pour calculer la TVA déductible
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Formulaire d'ajout */}
        <form onSubmit={handleSubmit} className="space-y-3 rounded-lg bg-muted/50 p-4">
          <p className="text-sm font-medium">Ajouter un achat</p>

          <div className="space-y-2">
            <Label htmlFor="purchase-desc">Description</Label>
            <Input
              id="purchase-desc"
              placeholder="ex. Ordinateur portable"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="purchase-amount">Montant HT (€)</Label>
              <Input
                id="purchase-amount"
                type="text"
                inputMode="decimal"
                placeholder="ex. 800"
                value={amountHTRaw}
                onChange={(e) => setAmountHTRaw(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="purchase-tva">Taux de TVA</Label>
              <Select
                value={String(tvaRate)}
                onValueChange={(v) => setTvaRate(Number(v) as TvaRate)}
              >
                <SelectTrigger id="purchase-tva">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TVA_RATES.map((r) => (
                    <SelectItem key={r.value} value={String(r.value)}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Ajouter l'achat
          </Button>
        </form>

        {/* Liste des achats */}
        {purchases.length > 0 ? (
          <div className="space-y-3">
            <div className="space-y-2">
              {purchases.map((purchase) => {
                const tvaMontant = (purchase.amountHT * purchase.tvaRate) / 100
                return (
                  <div
                    key={purchase.id}
                    className="flex items-center justify-between rounded-md border bg-background p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{purchase.description}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">
                          HT : {formatCurrency(purchase.amountHT)}
                        </span>
                        {purchase.tvaRate > 0 && (
                          <>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-green-700">
                              TVA : {formatCurrency(tvaMontant)}
                            </span>
                          </>
                        )}
                        <Badge variant="outline" className="text-xs ml-1">
                          {purchase.tvaRate}%
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive shrink-0 ml-2"
                      onClick={() => onRemove(purchase.id)}
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )
              })}
            </div>

            <Separator />

            {/* Totaux */}
            <div className="space-y-1.5 rounded-md bg-muted/50 p-3">
              <p className="text-sm font-medium flex items-center gap-1 mb-2">
                <Receipt className="h-4 w-4" />
                Récapitulatif achats
              </p>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total HT</span>
                <span className="tabular-nums">{formatCurrency(totalHT)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">TVA déductible</span>
                <span className="tabular-nums text-green-700">{formatCurrency(totalTVA)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm font-semibold">
                <span>Total TTC</span>
                <span className="tabular-nums">{formatCurrency(totalTTC)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
            <ShoppingCart className="h-10 w-10 mb-3 opacity-30" />
            <p className="text-sm">Aucun achat enregistré</p>
            <p className="text-xs mt-1">Ajoutez vos dépenses professionnelles ci-dessus</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
