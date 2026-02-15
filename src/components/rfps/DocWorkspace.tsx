"use client"

import { useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Download, FileText, Wand2 } from "lucide-react"
import { toast } from "sonner"
import type { ProposalSectionKey } from "@/lib/types"

const labels: Record<ProposalSectionKey, string> = {
  executive: "Executive",
  technical: "Technical",
  timeline: "Timeline",
  pricing: "Pricing",
}

export function DocWorkspace() {
  const [active, setActive] = useState<ProposalSectionKey>("executive")

  const [doc, setDoc] = useState<Record<ProposalSectionKey, string>>({
    executive: "This proposal outlines a scalable cloud solution...",
    technical: "We propose a microservices-based architecture...",
    timeline: "The project will be delivered in 6 months...",
    pricing: "Estimated cost: $120,000 with phased milestones...",
  })

  const keys = useMemo(() => Object.keys(doc) as ProposalSectionKey[], [doc])

  function regenerate(key: ProposalSectionKey) {
    setDoc((prev) => ({ ...prev, [key]: prev[key] + "\n\n(Regenerated ✨) Sharpened tone + clearer assumptions." }))
    toast.success(`Regenerated ${labels[key]} section`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Left: outline */}
      <div className="space-y-3">
        {keys.map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`glass border border-white/10 rounded-2xl px-4 py-3 text-left transition ${
              active === k ? "bg-blue-500/10 border-blue-400/20" : "hover:bg-white/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-sm">{labels[k]}</div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-xl glass border-white/10"
                  onClick={(e) => {
                    e.stopPropagation()
                    regenerate(k)
                  }}
                >
                  <Wand2 className="h-3 w-3 mr-1" />
                  Regen
                </Button>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Center: editor */}
      <div className="lg:col-span-2">
        <Card className="glass soft-shadow shine rounded-3xl border-white/10">
          <CardContent className="p-5">
            <Tabs value={active} onValueChange={(v) => setActive(v as ProposalSectionKey)}>
              <TabsList className="glass border-white/10">
                {keys.map((k) => (
                  <TabsTrigger key={k} value={k}>
                    {labels[k]}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="mt-4">
                <Textarea
                  value={doc[active]}
                  onChange={(e) => setDoc((p) => ({ ...p, [active]: e.target.value }))}
                  className="min-h-[340px] glass border-white/10 rounded-2xl"
                  placeholder={`Write ${labels[active]}...`}
                />
              </div>
            </Tabs>

            <div className="mt-6 flex gap-2">
              <Button
                className="bg-blue-600 hover:bg-blue-700 rounded-2xl"
                onClick={() => toast.message("Export (mock)", { description: "Later we’ll wire real PDF export." })}
              >
                <Download className="h-4 w-4 mr-2" /> Export PDF
              </Button>
              <Button
                variant="secondary"
                className="glass rounded-2xl border-white/10"
                onClick={() => toast.message("Export (mock)", { description: "Later we’ll wire real DOCX export." })}
              >
                <FileText className="h-4 w-4 mr-2" /> Export DOCX
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
