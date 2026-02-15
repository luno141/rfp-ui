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
import { UserPlus, Sparkles } from "lucide-react"

export default function SignUpPage() {
  const { signUp } = useAuth()
  const router = useRouter()
  const sp = useSearchParams()
  const next = sp.get("next") || "/"

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function submit() {
    if (!name || !email || !password) return toast.error("Fill all fields")
    setLoading(true)
    try {
      await signUp(name, email, password)
      toast.success("Account created")
      router.replace(next)
    } catch (e) {
      toast.error("Sign up failed", { description: (e as Error).message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="glass soft-shadow shine rounded-3xl border-white/10">
      <CardContent className="p-6">
        <div className="text-sm text-zinc-400">Create account</div>
        <div className="mt-1 text-2xl font-semibold flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-blue-300" />
          Sign up
        </div>
        <div className="mt-2 text-sm text-zinc-400">
          Start with local auth now. Connect backend later.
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

          <Separator className="bg-white/10" />

          <div className="space-y-2">
            <Input className="glass border-white/10 rounded-2xl" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
            <Input className="glass border-white/10 rounded-2xl" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            <Input className="glass border-white/10 rounded-2xl" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
          </div>

          <Button className="w-full rounded-2xl bg-blue-600/90 hover:bg-blue-600" onClick={submit} disabled={loading}>
            {loading ? "Creating…" : "Create account"}
          </Button>

          <div className="text-sm text-zinc-400 mt-3">
            Already have an account?{" "}
            <Link className="text-blue-200 hover:underline" href="/auth/sign-in">
              Sign in
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
