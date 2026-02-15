"use client"

import { useParams, useRouter } from "next/navigation"
import { RfpFlowHeader } from "@/components/rfps/RfpFlowHeader"
import { DocWorkspace } from "@/components/rfps/DocWorkspace"
import { Button } from "@/components/ui/button"
import { useMutation } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { toast } from "sonner"

export default function DocumentPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()

  const gen = useMutation({
    mutationFn: (sections: any) => api.generateProposalFromDoc(id, sections),
    onSuccess: () => {
      toast.success("Proposal generated", { description: "Opening proposal editor…" })
      router.push(`/rfps/${id}/proposal`)
    },
    onError: (e) => toast.error("Generation failed", { description: (e as Error).message }),
  })

  return (
    <div className="space-y-6">
      <RfpFlowHeader id={id} />

      <div className="glass soft-shadow rounded-3xl p-5 border border-white/10 flex items-center justify-between">
        <div className="text-sm text-zinc-400">Edit content, then generate a proposal draft.</div>
        <Button
          className="rounded-2xl bg-blue-600/90 hover:bg-blue-600"
          onClick={() =>
            gen.mutate({
              executive: "Executive summary draft…",
              technical: "Technical approach draft…",
              timeline: "Timeline draft…",
              pricing: "Pricing assumptions draft…",
            })
          }
          disabled={gen.isPending}
        >
          {gen.isPending ? "Generating…" : "Generate proposal"}
        </Button>
      </div>

      <DocWorkspace />
    </div>
  )
}
