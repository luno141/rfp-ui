"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { AuthSession } from "@/lib/auth"
import * as auth from "@/lib/auth"

type AuthCtx = {
  session: AuthSession | null
  isReady: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<void>
  signOut: () => void
}

const Ctx = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const s = auth.getSession()
    setSession(s)
    setIsReady(true)
  }, [])

  const value = useMemo<AuthCtx>(
    () => ({
      session,
      isReady,
      signIn: async (email, password) => {
        const s = auth.signIn(email, password)
        setSession(s)
      },
      signUp: async (name, email, password) => {
        const s = auth.signUp(name, email, password)
        setSession(s)
      },
      signOut: () => {
        auth.signOut()
        setSession(null)
      },
    }),
    [session, isReady]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}
