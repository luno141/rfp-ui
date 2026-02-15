"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText, ChevronRight } from "lucide-react"

const steps = [
  { label: "Processing", path: "processing" },
  { label: "Requirements", path: "requirements" },
]

export function RfpFlowHeader({ id }: { id: string }) {
  const pathname = usePathname()

  return (
    <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-zinc-400">RFP Flow</div>
          <div className="mt-1 text-2xl font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-300" />
            {id}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {steps.map((s, idx) => {
              const href = `/rfps/${id}/${s.path}`
              const active = pathname?.includes(`/${s.path}`)
              return (
                <div key={s.path} className="flex items-center gap-2">
                  <Button
                    asChild
                    variant="secondary"
                    className={`rounded-2xl border ${
                      active ? "border-blue-400/25 bg-blue-500/10" : "glass border-white/10"
                    }`}
                  >
                    <Link href={href}>{s.label}</Link>
                  </Button>
                  {idx !== steps.length - 1 ? <ChevronRight className="h-4 w-4 text-zinc-600" /> : null}
                </div>
              )
            })}
          </div>
        </div>

        <Button asChild variant="secondary" className="rounded-2xl glass border-white/10">
          <Link href="/">Dashboard</Link>
        </Button>
      </div>
    </div>
  )
}
