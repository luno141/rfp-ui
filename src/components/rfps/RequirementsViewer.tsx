"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Requirements, RequirementGroupKey } from "@/lib/types"
import { CheckCircle2, TrendingUp } from "lucide-react"

const order: RequirementGroupKey[] = ["Technical", "Security", "Timeline"]
function riskBadge(risk: "Low" | "Medium" | "High") {
  const base = "border border-white/10 rounded-full"
  if (risk === "High") return <Badge className={`${base} bg-red-500/15 text-red-200`}>High</Badge>
  if (risk === "Medium") return <Badge className={`${base} bg-yellow-500/15 text-yellow-200`}>Medium</Badge>
  return <Badge className={`${base} bg-emerald-500/15 text-emerald-200`}>Low</Badge>
}

export function RequirementsViewer({
  data,
  successRate = 78,
  risk = "Medium",
}: {
  data: Requirements
  successRate?: number
  risk?: "Low" | "Medium" | "High"
}) {
  const total = order.reduce((acc, g) => acc + (data[g]?.length ?? 0), 0)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      {/* Left: Read-only requirements */}
      <div className="lg:col-span-3 space-y-4">
        {order.map((g) => (
          <Card key={g} className="glass soft-shadow shine rounded-3xl border-white/10 lift">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{g}</div>
                <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20 rounded-full">
                  {(data[g] ?? []).length} items
                </Badge>
              </div>

              <div className="mt-4 space-y-2">
                {(data[g] ?? []).length === 0 ? (
                  <div className="text-sm text-zinc-400">No items detected.</div>
                ) : (
                  (data[g] ?? []).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-white/3 p-3 flex items-start justify-between gap-3"
                    >
                      <div className="flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-300 mt-0.5" />
                        <div className="text-sm text-zinc-200">{item.text}</div>
                      </div>
                      <div className="shrink-0">{riskBadge(item.risk)}</div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Right: BIG Success Rate window */}
      <div className="lg:col-span-2">
        <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift lg:sticky lg:top-6">
          <CardContent className="p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm text-zinc-400">Proposal readiness</div>
                <div className="mt-1 text-2xl font-semibold">Success Rate</div>
                <div className="mt-2 text-sm text-zinc-400">
                  Read-only extraction view. When backend connects, this score will be model-driven.
                </div>
              </div>

              <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20 rounded-full">
                Risk: {risk}
              </Badge>
            </div>

            <div className="mt-6 rounded-3xl border border-blue-400/20 bg-blue-500/10 p-6">
              <div className="flex items-center gap-2 text-blue-100">
                <TrendingUp className="h-5 w-5 text-blue-200" />
                <div className="text-base font-semibold">Win likelihood</div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div className="text-6xl font-semibold text-blue-200 leading-none">{successRate}%</div>
                <div className="text-sm text-zinc-300">{total} requirements detected</div>
              </div>

              <div className="mt-4 h-3 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-blue-500/70"
                  style={{ width: `${Math.max(0, Math.min(100, successRate))}%` }}
                />
              </div>

              <div className="mt-4 text-xs text-zinc-400">
                Later: missing compliance, pricing fit, timeline fit, capability mapping, historical win patterns.
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-white/10 bg-white/3 p-5">
              <div className="font-semibold">Next step</div>
              <div className="mt-1 text-sm text-zinc-400">
                Upload multiple PDFs together to compare them (Gains, Principal, Time) with charts.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
