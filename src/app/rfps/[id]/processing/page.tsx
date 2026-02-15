"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PipelineStepper, PipelineStep } from "@/components/rfps/PipelineStepper"
import { ArrowRight, FileText } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { api } from "@/lib/api"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"
import { RfpFlowHeader } from "@/components/rfps/RfpFlowHeader"

export default function ProcessingPage() {
  const { id } = useParams<{ id: string }>()
  const [phase, setPhase] = useState(0)
  const router = useRouter()
  const qc = useQueryClient()

  const steps: PipelineStep[] = useMemo(() => {
    const map: PipelineStep[] = [
      { key: "parse", title: "Parsing document", desc: "Reading PDF structure, tables, and sections.", status: phase >= 1 ? "done" : "active" },
      { key: "req", title: "Extracting requirements", desc: "Finding technical, compliance, timeline items.", status: phase >= 2 ? "done" : phase === 1 ? "active" : "todo" },
      { key: "match", title: "Matching capabilities", desc: "Mapping requirements to your past work + offerings.", status: phase >= 3 ? "done" : phase === 2 ? "active" : "todo" },
      { key: "pricing", title: "Estimating pricing", desc: "Generating a cost breakdown and assumptions.", status: phase >= 4 ? "done" : phase === 3 ? "active" : "todo" },
    ]
    return map
  }, [phase])

  useEffect(() => {
    const t = setInterval(() => setPhase((p) => Math.min(4, p + 1)), 1200)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (phase === 4) {
      ;(async () => {
        try {
          await api.setRfpStatus(id, "Parsed")
          await qc.invalidateQueries({ queryKey: ["rfps"] })
          toast.success("Parsing complete", { description: "Requirements are ready for review." })
        } catch {}
      })()
    }
  }, [phase, id, qc])

  const done = phase === 4

  return (
    <div className="space-y-6">
      <RfpFlowHeader id={id} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <PipelineStepper steps={steps} />
        </div>

        <div className="space-y-4">
          <div className="glass soft-shadow rounded-3xl p-5 border border-white/10">
            <div className="font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-300" />
              Status
            </div>
            <div className="mt-2 text-sm text-zinc-400">
              {done ? "Parsed. Ready for requirements review." : "Reading document…"}
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 flex-1"
                disabled={!done}
                onClick={() => router.push(`/rfps/${id}/requirements`)}
              >
                Review requirements <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button asChild variant="secondary" className="rounded-2xl glass border-white/10">
                <Link href="/">Back</Link>
              </Button>
            </div>

            {!done && (
              <div className="mt-3 text-xs text-zinc-500">
                Auto-progress is mock. Later the backend will drive these steps with real events.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
