"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { useAuth } from "@/components/auth/AuthProvider"
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/auth"
import { Lock, Sparkles } from "lucide-react"

export default function SignInPage() {
  const { signIn } = useAuth()
  const router = useRouter()
  const sp = useSearchParams()
  const next = sp.get("next") || "/"

  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [loading, setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    try {
      await signIn(email, password)
      toast.success("Signed in")
      router.replace(next)
    } catch (e) {
      toast.error("Sign in failed", { description: (e as Error).message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="glass soft-shadow shine rounded-3xl border-white/10">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-zinc-400">Welcome back</div>
            <div className="mt-1 text-2xl font-semibold flex items-center gap-2">
              <Lock className="h-5 w-5 text-blue-300" />
              Sign in
            </div>
            <div className="mt-2 text-sm text-zinc-400">
              Use the demo user or create your own account.
            </div>
          </div>
          <div className="glass rounded-2xl border border-white/10 px-3 py-2 text-xs text-blue-200">
            Demo ready
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <Button
            variant="secondary"
            className="w-full rounded-2xl glass border-white/10"
            onClick={() => toast.message("Coming soon", { description: "OAuth will be wired later." })}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Continue with Google
          </Button>

          <Button
            variant="secondary"
            className="w-full rounded-2xl glass border-white/10"
            onClick={() => toast.message("Coming soon", { description: "OAuth will be wired later." })}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Continue with GitHub
          </Button>

          <Separator className="bg-white/10" />

          <div className="space-y-2">
            <Input className="glass border-white/10 rounded-2xl" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            <Input className="glass border-white/10 rounded-2xl" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
          </div>

          <Button className="w-full rounded-2xl bg-blue-600/90 hover:bg-blue-600" onClick={submit} disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>

          <div className="mt-3 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-4 text-sm text-zinc-300">
            <div className="text-xs text-zinc-400">Demo credentials</div>
            <div className="mt-1">Email: <span className="text-blue-200">{DEMO_EMAIL}</span></div>
            <div>Password: <span className="text-blue-200">{DEMO_PASSWORD}</span></div>
          </div>

          <div className="text-sm text-zinc-400 mt-3">
            Don’t have an account?{" "}
            <Link className="text-blue-200 hover:underline" href="/auth/sign-up">
              Sign up
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
