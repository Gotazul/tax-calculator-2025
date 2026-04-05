import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { RevenueForm } from "@/components/calculator/RevenueForm"
import { TaxResults } from "@/components/calculator/TaxResults"
import { PurchaseManager } from "@/components/calculator/PurchaseManager"
import { TaxGuide } from "@/components/calculator/TaxGuide"
import { useTaxCalculation } from "@/hooks/useTaxCalculation"
import { RotateCcw, Calculator, ShoppingCart, BookOpen, Flag } from "lucide-react"

export default function App() {
  const {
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
  } = useTaxCalculation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">AutoEntrepreneur Taxes</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Calcul des charges 2025</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
              <Flag className="h-3 w-3" />
              France 2025
            </div>
            <Button variant="outline" size="sm" onClick={reset} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Réinitialiser
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Tabs defaultValue="calculator">
          <TabsList className="mb-6 w-full sm:w-auto">
            <TabsTrigger value="calculator" className="gap-1.5">
              <Calculator className="h-4 w-4" />
              Calculateur
            </TabsTrigger>
            <TabsTrigger value="purchases" className="gap-1.5">
              <ShoppingCart className="h-4 w-4" />
              Achats
              {purchases.length > 0 && (
                <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                  {purchases.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="guide" className="gap-1.5">
              <BookOpen className="h-4 w-4" />
              Guide fiscal
            </TabsTrigger>
          </TabsList>

          {/* Onglet Calculateur */}
          <TabsContent value="calculator">
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <RevenueForm
                  revenueRaw={revenueRaw}
                  onRevenueChange={setRevenueRaw}
                  activityType={activityType}
                  onActivityTypeChange={setActivityType}
                  period={period}
                  onPeriodChange={setPeriod}
                  isAcre={isAcre}
                  onAcreChange={setIsAcre}
                  hasVersementLiberatoire={hasVersementLiberatoire}
                  onVersementLiberatoireChange={setHasVersementLiberatoire}
                />
              </div>

              <div>
                {result ? (
                  <TaxResults result={result} activityType={activityType} period={period} />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full min-h-[300px] rounded-lg border-2 border-dashed border-border text-center p-8">
                    <Calculator className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground font-medium">
                      Saisissez votre chiffre d'affaires
                    </p>
                    <p className="text-sm text-muted-foreground/70 mt-1">
                      Les résultats s'afficheront ici automatiquement
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Onglet Achats */}
          <TabsContent value="purchases">
            <div className="max-w-lg">
              <PurchaseManager
                purchases={purchases}
                onAdd={addPurchase}
                onRemove={removePurchase}
              />
            </div>
          </TabsContent>

          {/* Onglet Guide */}
          <TabsContent value="guide">
            <div className="max-w-2xl">
              <TaxGuide />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
