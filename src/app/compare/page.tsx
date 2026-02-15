"use client"

import { useMemo } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CompareCharts } from "@/components/compare/CompareCharts"
import { ArrowLeft, BarChart3 } from "lucide-react"

type CompareRow = {
  name: string
  principal: number
  gains: number
  timeDays: number
}

export default function ComparePage() {
  const sp = useSearchParams()
  const router = useRouter()

  const names = (sp.get("names") || "").split(",").filter(Boolean)

  const rows: CompareRow[] = useMemo(() => {
    if (names.length === 0) return []

    return names.map((n, i) => ({
      name: decodeURIComponent(n),
      principal: 800000 + i * 220000,
      gains: 160000 + i * 35000,
      timeDays: 120 + i * 35,
    }))
  }, [names])

  const totalPrincipal = rows.reduce((a, b) => a + b.principal, 0)
  const totalGains = rows.reduce((a, b) => a + b.gains, 0)
  const avgTime =
    rows.length > 0
      ? Math.round(rows.reduce((a, b) => a + b.timeDays, 0) / rows.length)
      : 0

  // 🔴 EMPTY STATE
  if (rows.length === 0) {
    return (
      <div className="space-y-6">
        <div className="glass soft-shadow shine rounded-3xl p-10 border border-white/10 lift text-center">
          <BarChart3 className="mx-auto h-10 w-10 text-blue-300" />

          <div className="mt-4 text-xl font-semibold">No PDFs selected</div>
          <div className="mt-2 text-sm text-zinc-400">
            Go to the RFPs page and select 2 or more PDFs to compare.
          </div>

          <Button
            className="mt-6 rounded-2xl bg-blue-600/90 hover:bg-blue-600 btn-glow"
            onClick={() => router.push("/rfps")}
          >
            Go to RFPs
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10 lift flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-zinc-400">Compare</div>
          <div className="mt-1 text-2xl font-semibold">
            Multi-PDF Statistical Comparison
          </div>
          <div className="mt-2 text-sm text-zinc-400">
            Gains, principal amount, and timeline comparison across selected RFPs.
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {rows.map((r) => (
              <Badge
                key={r.name}
                className="bg-blue-500/15 text-blue-200 border border-blue-400/20 rounded-full max-w-[180px] truncate"
              >
                {r.name}
              </Badge>
            ))}
          </div>
        </div>

        <Button
          variant="secondary"
          className="rounded-2xl glass border-white/10"
          onClick={() => router.push("/rfps")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift">
          <CardContent className="p-5">
            <div className="text-sm text-zinc-400">Total Gains</div>
            <div className="mt-2 text-2xl font-semibold text-blue-200">
              ₹{new Intl.NumberFormat("en-IN").format(totalGains)}
            </div>
          </CardContent>
        </Card>

        <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift">
          <CardContent className="p-5">
            <div className="text-sm text-zinc-400">Total Principal</div>
            <div className="mt-2 text-2xl font-semibold text-blue-200">
              ₹{new Intl.NumberFormat("en-IN").format(totalPrincipal)}
            </div>
          </CardContent>
        </Card>

        <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift">
          <CardContent className="p-5">
            <div className="text-sm text-zinc-400">Avg Timeline</div>
            <div className="mt-2 text-2xl font-semibold text-blue-200">
              {avgTime} days
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift">
        <CardContent className="p-6">
          <CompareCharts rows={rows} />
        </CardContent>
      </Card>
    </div>
  )
}
