"use client"

import { useParams, useRouter } from "next/navigation"
import { useMutation, useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { RfpFlowHeader } from "@/components/rfps/RfpFlowHeader"
import { RequirementsViewer } from "@/components/rfps/RequirementsViewer"

export default function RequirementsPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()

  const q = useQuery({
    queryKey: ["requirements", id],
    queryFn: () => api.getRequirements(id),
  })

  const suggest = useMutation({
    mutationFn: () => api.suggestMissing(id),
    onSuccess: (items) => toast.message("Suggestions", { description: items.join(" • ") }),
    onError: (e) => toast.error("Suggest failed", { description: (e as Error).message }),
  })

  return (
    <div className="space-y-6">
      <RfpFlowHeader id={id} />

      {q.isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Skeleton className="h-[520px] rounded-3xl lg:col-span-2" />
          <Skeleton className="h-[520px] rounded-3xl" />
        </div>
      ) : q.isError ? (
        <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
          <div className="font-semibold">Couldn’t load requirements</div>
          <div className="text-sm text-zinc-400 mt-1">{(q.error as Error).message}</div>
          <div className="mt-4">
            <Button
              className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 btn-glow"
              onClick={() => q.refetch()}
            >
              Retry
            </Button>
          </div>
        </div>
      ) : (

<RequirementsViewer data={q.data!} successRate={78} risk="Medium" />

      )}
    </div>
  )
}
