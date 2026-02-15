"use client"

import { useEffect } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/components/auth/AuthProvider"

const PUBLIC_PREFIXES = ["/auth"]

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { session, isReady } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const sp = useSearchParams()

  const isPublic = PUBLIC_PREFIXES.some((p) => (pathname ?? "").startsWith(p))

  useEffect(() => {
    if (!isReady) return
    if (isPublic) return
    if (session) return

    const next = encodeURIComponent(pathname + (sp?.toString() ? `?${sp.toString()}` : ""))
    router.replace(`/auth/sign-in?next=${next}`)
  }, [isReady, isPublic, session, pathname, router, sp])

  if (isPublic) return <>{children}</>
  if (!isReady) return null
  if (!session) return null
  return <>{children}</>
}
