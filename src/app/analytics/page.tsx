import { Card, CardContent } from "@/components/ui/card"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
        <div className="text-sm text-zinc-400">Analytics</div>
        <div className="mt-1 text-2xl font-semibold">Win signals</div>
        <div className="mt-2 text-sm text-zinc-400">Score trends and risk breakdown later.</div>
      </div>

      <Card className="glass soft-shadow rounded-3xl border-white/10">
        <CardContent className="p-6 text-sm text-zinc-300">
          Coming soon: proposal strength history, risk reasons, missing compliance heatmap.
        </CardContent>
      </Card>
    </div>
  )
}
