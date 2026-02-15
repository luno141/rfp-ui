"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Bell, Upload, Search, X, Files } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useMemo, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@/components/auth/AuthProvider"

export function Topbar() {
  const { signOut, session } = useAuth()
  const [open, setOpen] = useState(false)

  // MULTI FILES
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const qc = useQueryClient()

  const totalCount = files.length
  const hasFiles = totalCount > 0
  const isCompareMode = totalCount >= 2

  const prettyNames = useMemo(() => files.map((f) => f.name), [files])

  function resetDialog() {
    setFiles([])
    setLoading(false)
  }

  async function doUpload() {
    if (!hasFiles) return toast.error("Choose at least one PDF")
    setLoading(true)

    try {
      // Mock: create an RFP record per file (backend later will upload binary)
      const created = []
      for (const f of files) {
        const rfp = await api.createRfp(f.name)
        created.push(rfp)
      }

      toast.success("Uploaded", {
        description: isCompareMode
          ? `${created.length} PDFs queued for comparison.`
          : "RFP is now processing.",
      })

      await qc.invalidateQueries({ queryKey: ["rfps"] })
      setOpen(false)

      if (created.length === 1) {
        router.push(`/rfps/${created[0].id}/processing`)
      } else {
        // Pass ids + names to compare page
        const ids = created.map((r) => encodeURIComponent(r.id)).join(",")
        const names = created.map((r) => encodeURIComponent(r.name)).join(",")
        router.push(`/compare?ids=${ids}&names=${names}`)
      }

      resetDialog()
    } catch (e) {
      toast.error("Upload failed", { description: (e as Error).message })
    } finally {
      setLoading(false)
    }
  }

  function onPickFiles(list: FileList | null) {
    if (!list?.length) return
    const picked = Array.from(list)

    // Only PDFs (defensive)
    const pdfs = picked.filter((f) => f.name.toLowerCase().endsWith(".pdf"))
    if (pdfs.length !== picked.length) {
      toast.message("Some files skipped", { description: "Only PDF files are accepted." })
    }

    // De-dupe by name
    const merged = [...files]
    for (const f of pdfs) {
      if (!merged.some((x) => x.name === f.name)) merged.push(f)
    }

    setFiles(merged)
  }

  function removeFile(name: string) {
    setFiles((prev) => prev.filter((f) => f.name !== name))
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          placeholder="Search RFPs, requirements, proposals..."
          className="pl-9 glass border-white/10 rounded-2xl"
        />
      </div>

      <Button
        variant="secondary"
        className="glass border-white/10 rounded-2xl"
        onClick={() => {
          router.push("/compare")
          toast.message("Compare", { description: "Upload 2+ PDFs to view comparisons." })
        }}
      >
        <Files className="h-4 w-4 mr-2" />
        Compare
      </Button>

      <Button
        variant="secondary"
        className="glass border-white/10 rounded-2xl"
        onClick={() => {
          signOut()
          toast.message("Signed out")
          router.replace("/auth/sign-in")
        }}
      >
        Sign out
      </Button>

      <Button
        className="rounded-2xl bg-blue-600/90 hover:bg-blue-600 btn-glow"
        onClick={() => setOpen(true)}
      >
        <Upload className="h-4 w-4 mr-2" />
        Upload
      </Button>

      <Button variant="secondary" className="glass border-white/10 rounded-2xl">
        <Bell className="h-4 w-4" />
      </Button>

      <div className="glass rounded-2xl px-3 py-2 border border-white/10 text-sm text-zinc-300">
        {session?.user?.email ?? "user@company"}
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v)
          if (!v) resetDialog()
        }}
      >
        <DialogContent className="glass border-white/10 rounded-3xl">
          <DialogHeader>
            <DialogTitle>Upload RFP PDFs</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/3 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Select PDFs</div>
                  <div className="text-xs text-zinc-400 mt-1">
                    Upload 1 PDF to process, or 2+ to compare stats later.
                  </div>
                </div>

                <div className="text-xs text-zinc-400">
                  {totalCount === 0 ? "No files" : `${totalCount} file${totalCount > 1 ? "s" : ""}`}
                </div>
              </div>

              <div className="mt-3">
                <input
                  type="file"
                  accept=".pdf"
                  multiple
                  className="w-full text-sm text-zinc-300"
                  onChange={(e) => onPickFiles(e.target.files)}
                />
              </div>

              {hasFiles && (
                <div className="mt-4 space-y-2">
                  {prettyNames.map((name) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/3 px-3 py-2"
                    >
                      <div className="text-sm text-zinc-200 truncate pr-3">{name}</div>
                      <button
                        className="text-zinc-400 hover:text-zinc-200"
                        onClick={() => removeFile(name)}
                        aria-label={`Remove ${name}`}
                        type="button"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {hasFiles && (
                <div className="mt-3 flex gap-2">
                  <Button
                    variant="secondary"
                    className="rounded-2xl glass border-white/10"
                    onClick={() => setFiles([])}
                    type="button"
                  >
                    Clear
                  </Button>

                  <div className="text-xs text-zinc-400 flex items-center">
                    Mode:{" "}
                    <span className="ml-1 text-blue-200">
                      {isCompareMode ? "Compare" : "Single RFP"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <Button
              className="w-full rounded-2xl bg-blue-600/90 hover:bg-blue-600 btn-glow"
              onClick={doUpload}
              disabled={loading || !hasFiles}
            >
              {loading
                ? "Uploading…"
                : isCompareMode
                ? "Upload & Compare"
                : "Start processing"}
            </Button>

            <div className="text-xs text-zinc-400">
              Mock upload right now. Later we’ll send binaries to backend and compute comparison graphs for{" "}
              <span className="text-blue-200">Gains</span>,{" "}
              <span className="text-blue-200">Principal</span>, and{" "}
              <span className="text-blue-200">Time</span>.
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
