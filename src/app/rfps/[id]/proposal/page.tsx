"use client"

import { useParams } from "next/navigation"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { ProposalEditor } from "@/components/rfps/ProposalEditor"
import { StrengthCard } from "@/components/rfps/StrengthCard"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { toast } from "sonner"
import type { ProposalSectionKey } from "@/lib/types"
import { RfpFlowHeader } from "@/components/rfps/RfpFlowHeader"
import { Skeleton } from "@/components/ui/skeleton"

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function ProposalPage() {
  const { id } = useParams<{ id: string }>()
  const qc = useQueryClient()

  const q = useQuery({
    queryKey: ["proposal", id],
    queryFn: () => api.getProposal(id),
  })

  const regen = useMutation({
    mutationFn: (key: ProposalSectionKey) => api.regenerateProposalSection(id, key),
    onSuccess: (p) => {
      qc.setQueryData(["proposal", id], p)
      toast.success("Section updated")
    },
    onError: (e) => toast.error("Regenerate failed", { description: (e as Error).message }),
  })

  if (q.isLoading) {
    return (
      <div className="space-y-6">
        <RfpFlowHeader id={id} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Skeleton className="h-[620px] rounded-3xl lg:col-span-2" />
          <Skeleton className="h-[260px] rounded-3xl" />
        </div>
      </div>
    )
  }

  if (q.isError) {
    return (
      <div className="space-y-6">
        <RfpFlowHeader id={id} />
        <div className="glass soft-shadow rounded-3xl p-6 border border-white/10">
          <div className="font-semibold">Couldn’t load proposal</div>
          <div className="text-sm text-zinc-400 mt-1">{(q.error as Error).message}</div>
          <div className="mt-4">
            <Button className="rounded-2xl bg-blue-600/90 hover:bg-blue-600" onClick={() => q.refetch()}>
              Retry
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const proposal = q.data!

  return (
    <div className="space-y-6">
      <RfpFlowHeader id={id} />

      <div className="glass soft-shadow rounded-3xl p-6 border border-white/10 flex justify-between">
        <div>
          <div className="text-sm text-zinc-400">Generated Proposal</div>
          <div className="text-xl font-semibold">{id}</div>
        </div>

        <div className="flex gap-2">
          <Button
            className="bg-blue-600 rounded-xl"
            onClick={() => {
              downloadText(`${id}.pdf.txt`, JSON.stringify(proposal, null, 2))
              toast.success("Exported (mock)", { description: "Later: real PDF export." })
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>

          <Button
            variant="secondary"
            className="glass rounded-xl"
            onClick={() => {
              downloadText(`${id}.docx.txt`, JSON.stringify(proposal, null, 2))
              toast.success("Exported (mock)", { description: "Later: real DOCX export." })
            }}
          >
            Export DOCX
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ProposalEditor
            proposal={proposal}
            onRegen={(k) => regen.mutate(k)}
            regenKey={(regen.variables as any) ?? null}
          />
        </div>
        <div>
          <StrengthCard />
        </div>
      </div>
    </div>
  )
}
