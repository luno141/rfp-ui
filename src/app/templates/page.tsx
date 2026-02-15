import { Card, CardContent } from "@/components/ui/card"

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
        <div className="text-sm text-zinc-400">Templates</div>
        <div className="mt-1 text-2xl font-semibold">Proposal templates</div>
        <div className="mt-2 text-sm text-zinc-400">Wire this to real template storage later.</div>
      </div>

      <Card className="glass soft-shadow rounded-3xl border-white/10">
        <CardContent className="p-6 text-sm text-zinc-300">
          Coming soon: industry templates (Banking, SaaS, Government, Healthcare).
        </CardContent>
      </Card>
    </div>
  )
}
