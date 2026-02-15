"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wand2 } from "lucide-react"
import type { Proposal, ProposalSectionKey } from "@/lib/types"

const order: { key: ProposalSectionKey; label: string }[] = [
  { key: "executive", label: "Executive Summary" },
  { key: "technical", label: "Technical Approach" },
  { key: "timeline", label: "Implementation Plan" },
  { key: "pricing", label: "Pricing" },
]

export function ProposalEditor({
  proposal,
  onRegen,
  regenKey,
}: {
  proposal: Proposal
  onRegen: (key: ProposalSectionKey) => void
  regenKey?: ProposalSectionKey | null
}) {
  return (
    <div className="space-y-4">
      {order.map((s) => (
        <Card key={s.key} className="glass soft-shadow rounded-3xl border-white/10">
          <CardContent className="p-5">
            <div className="flex justify-between items-center">
              <div className="font-semibold">{s.label}</div>
              <Button
                size="sm"
                variant="secondary"
                className="glass rounded-xl border-white/10"
                onClick={() => onRegen(s.key)}
                disabled={regenKey === s.key}
              >
                <Wand2 className="h-4 w-4 mr-1" />
                {regenKey === s.key ? "Regenerating…" : "Regenerate"}
              </Button>
            </div>

            <div className="mt-3 whitespace-pre-wrap text-sm text-zinc-300">
              {proposal.sections[s.key] || "No content yet…"}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
