"use client"

import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { StatCard } from "@/components/dashboard/StatCard"
import { RecentRfps } from "@/components/dashboard/RecentRfps"
import { StorageCard } from "@/components/dashboard/StorageCard"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function Page() {
  const q = useQuery({
    queryKey: ["rfps"],
    queryFn: api.listRfps,
  })

  const rfps = q.data ?? []
  const stats = [
    { label: "RFPs Uploaded", value: String(rfps.length) },
    { label: "Proposals Generated", value: String(rfps.filter(r => r.status === "Proposal Ready").length) },
    { label: "Avg Win Score", value: "78%" },
  ]

  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
        <div className="text-sm text-zinc-400">Dashboard</div>
        <div className="mt-1 text-2xl font-semibold">Proposal Pipeline</div>
        <div className="mt-2 text-sm text-zinc-400 max-w-2xl">
          Upload an RFP, review extracted requirements, generate an editable proposal, then export PDF/DOCX.
        </div>
      </div>

      {q.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-[120px] rounded-3xl" />
          <Skeleton className="h-[120px] rounded-3xl" />
          <Skeleton className="h-[120px] rounded-3xl" />
        </div>
      ) : q.isError ? (
        <div className="glass soft-shadow rounded-3xl p-6 border border-white/10">
          <div className="font-semibold">Couldn’t load RFPs</div>
          <div className="text-sm text-zinc-400 mt-1">{(q.error as Error).message}</div>
          <div className="mt-4 flex gap-2">
            <Button
              className="rounded-2xl bg-blue-600/90 hover:bg-blue-600"
              onClick={() => {
                toast.message("Retrying…")
                q.refetch()
              }}
            >
              Retry
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((s) => (
              <StatCard key={s.label} label={s.label} value={s.value} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <RecentRfps items={rfps as any} />
            </div>
            <div className="space-y-4">
              <StorageCard used={6.4} total={20} />
              <div className="glass soft-shadow rounded-3xl p-5 border border-white/10">
                <div className="font-semibold">Quick Start</div>
                <ol className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li>1. Upload an RFP</li>
                  <li>2. Verify requirements</li>
                  <li>3. Generate proposal</li>
                  <li>4. Export and send</li>
                </ol>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
