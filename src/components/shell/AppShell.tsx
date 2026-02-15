"use client"

import { Sidebar } from "./Sidebar"
import { Topbar } from "./Topbar"
import { usePathname } from "next/navigation"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuth = (pathname ?? "").startsWith("/auth")

  if (isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">{children}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <div className="px-6 py-5">
          <Topbar />
        </div>
        <main className="px-6 pb-10">{children}</main>
      </div>
    </div>
  )
}
