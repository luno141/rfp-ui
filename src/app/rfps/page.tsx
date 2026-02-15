"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { Files } from "lucide-react"

type RfpItem = { id: string; name: string; status: string; updated?: string }

export default function RfpsPage() {
  const router = useRouter()
  const q = useQuery({ queryKey: ["rfps"], queryFn: api.listRfps })
  const [selected, setSelected] = useState<Record<string, boolean>>({})

  const rfps: RfpItem[] = q.data ?? []

  const selectedIds = useMemo(
    () => rfps.filter((r) => selected[r.id]).map((r) => r.id),
    [rfps, selected]
  )
  const selectedNames = useMemo(
    () => rfps.filter((r) => selected[r.id]).map((r) => r.name),
    [rfps, selected]
  )

  const selectedCount = selectedIds.length

  function toggle(id: string) {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function clear() {
    setSelected({})
  }

  function compareSelected() {
    if (selectedCount < 2) {
      return toast.error("Select at least 2 RFPs to compare")
    }
    const ids = selectedIds.map((x) => encodeURIComponent(x)).join(",")
    const names = selectedNames.map((x) => encodeURIComponent(x)).join(",")
    router.push(`/compare?ids=${ids}&names=${names}`)
  }

  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10 lift flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-zinc-400">RFPs</div>
          <div className="mt-1 text-2xl font-semibold">All uploads</div>
          <div className="mt-2 text-sm text-zinc-400">
            Select 2+ items to compare Gains, Principal, and Time.
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="rounded-2xl glass border-white/10"
            onClick={clear}
            disabled={selectedCount === 0}
          >
            Clear
          </Button>

          <Button
            className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 btn-glow"
            onClick={compareSelected}
            disabled={selectedCount < 2}
          >
            <Files className="h-4 w-4 mr-2" />
            Compare selected ({selectedCount})
          </Button>
        </div>
      </div>

      {q.isLoading ? (
        <div className="glass soft-shadow rounded-3xl border-white/10 p-6 text-zinc-300">
          Loading…
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rfps.map((r) => (
            <Card key={r.id} className="glass soft-shadow shine rounded-3xl border-white/10 lift">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={!!selected[r.id]}
                      onChange={() => toggle(r.id)}
                      className="mt-1 h-4 w-4 accent-blue-500"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-zinc-100 truncate">{r.name}</div>
                      <div className="text-xs text-zinc-400 mt-1">{r.status}</div>
                    </div>
                  </label>

                  <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20 rounded-full">
                    {r.status}
                  </Badge>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button asChild variant="secondary" className="glass border-white/10 rounded-2xl">
                    <Link href={`/rfps/${r.id}/processing`}>Open</Link>
                  </Button>

                  <Button
                    variant="secondary"
                    className="glass border-white/10 rounded-2xl"
                    onClick={() => {
                      // quick-compare with one more selected item
                      if (selectedCount === 0) {
                        setSelected({ [r.id]: true })
                        toast.message("Selected", { description: "Pick one more RFP to compare." })
                      } else if (selectedCount === 1 && !selected[r.id]) {
                        const other = selectedIds[0]
                        const ids = [other, r.id].map((x) => encodeURIComponent(x)).join(",")
                        const names = [
                          rfps.find((x) => x.id === other)?.name ?? "A",
                          r.name,
                        ].map((x) => encodeURIComponent(x)).join(",")
                        router.push(`/compare?ids=${ids}&names=${names}`)
                      } else {
                        toast.message("Use bulk compare", { description: "Select 2+ and click Compare selected." })
                      }
                    }}
                  >
                    Quick compare
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
