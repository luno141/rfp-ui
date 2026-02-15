"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutGrid, FileText, Layers, Users2, BarChart3, Settings2 } from "lucide-react"

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/rfps", label: "RFPs", icon: FileText },
  { href: "/templates", label: "Templates", icon: Layers },
  { href: "/team", label: "Team", icon: Users2 },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings2 },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[260px] hidden md:flex flex-col gap-4 px-4 py-6">
      <div className="glass soft-shadow shine rounded-3xl border-white/10 p-5">
        <div className="text-sm text-zinc-400">RFP Studio</div>
        <div className="mt-1 text-xl font-semibold">Workspace</div>
        <div className="mt-2 text-xs text-zinc-500">UI-first build</div>
      </div>

      <nav className="glass soft-shadow rounded-3xl border-white/10 p-3">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/" && (pathname ?? "").startsWith(item.href))

          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition",
                "hover:bg-white/5",
                active ? "bg-blue-500/10 border border-blue-400/20" : "border border-transparent"
              )}
            >
              <Icon className={cn("h-4 w-4", active ? "text-blue-200" : "text-zinc-400")} />
              <span className={cn(active ? "text-zinc-100" : "text-zinc-300")}>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="glass rounded-3xl border border-white/10 p-4 text-xs text-zinc-400">
        Tip: Upload from the top bar, then open Processing → Requirements.
      </div>
    </aside>
  )
}
