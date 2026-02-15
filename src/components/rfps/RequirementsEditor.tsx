"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Wand2, Save } from "lucide-react"
import type { RequirementGroupKey, Requirements } from "@/lib/types"

const groups: RequirementGroupKey[] = ["Technical", "Compliance", "Timeline", "Security", "Other"]

export function RequirementsEditor({
  initial,
  onSave,
  onSuggest,
  saving,
}: {
  initial: Requirements
  onSave: (reqs: Requirements) => void
  onSuggest: () => void
  saving: boolean
}) {
  const [data, setData] = useState<Requirements>(initial)
  const [newText, setNewText] = useState<Record<RequirementGroupKey, string>>({
    Technical: "",
    Compliance: "",
    Timeline: "",
    Security: "",
    Other: "",
  })

  useEffect(() => setData(initial), [initial])

  const count = useMemo(() => groups.reduce((a, g) => a + (data[g]?.length ?? 0), 0), [data])

  function addItem(group: RequirementGroupKey) {
    const text = (newText[group] || "").trim()
    if (!text) return
    setData((prev) => ({
      ...prev,
      [group]: [{ id: crypto.randomUUID(), text, risk: "Medium", checked: true }, ...(prev[group] ?? [])],
    }))
    setNewText((prev) => ({ ...prev, [group]: "" }))
  }

  function removeItem(group: RequirementGroupKey, id: string) {
    setData((prev) => ({ ...prev, [group]: (prev[group] ?? []).filter((x) => x.id !== id) }))
  }

  function updateItem(group: RequirementGroupKey, id: string, text: string) {
    setData((prev) => ({
      ...prev,
      [group]: (prev[group] ?? []).map((x) => (x.id === id ? { ...x, text } : x)),
    }))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        {groups.map((g) => (
          <Card key={g} className="glass soft-shadow shine rounded-3xl border-white/10">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{g}</div>
                <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20">
                  {(data[g] ?? []).length} items
                </Badge>
              </div>

              <div className="mt-4 flex gap-2">
                <Input
                  value={newText[g]}
                  onChange={(e) => setNewText((p) => ({ ...p, [g]: e.target.value }))}
                  placeholder={`Add a requirement to ${g}...`}
                  className="glass border-white/10 rounded-2xl"
                />
                <Button onClick={() => addItem(g)} className="rounded-2xl bg-blue-600/90 hover:bg-blue-600">
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>

              <div className="mt-4 space-y-2">
                {(data[g] ?? []).map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/10 bg-white/3 hover:bg-white/6 transition p-3">
                    <div className="flex items-start gap-2">
                      <input className="mt-1.5 h-4 w-4 accent-blue-500" type="checkbox" defaultChecked />
                      <div className="flex-1">
                        <input
                          value={item.text}
                          onChange={(e) => updateItem(g, item.id, e.target.value)}
                          className="w-full bg-transparent outline-none text-sm text-zinc-100"
                        />
                        <div className="mt-2 flex items-center gap-2">
                          <Badge variant="secondary" className="glass border-white/10 rounded-full">
                            Risk: {item.risk}
                          </Badge>
                          <span className="text-xs text-zinc-500">Editable</span>
                        </div>
                      </div>

                      <Button variant="secondary" className="rounded-2xl glass border-white/10" onClick={() => removeItem(g, item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <Card className="glass soft-shadow rounded-3xl border-white/10">
          <CardContent className="p-5">
            <div className="font-semibold">Actions</div>
            <div className="text-xs text-zinc-400 mt-1">{count} total requirements</div>

            <div className="mt-4 flex flex-col gap-2">
              <Button className="rounded-2xl bg-blue-600/90 hover:bg-blue-600" onClick={() => onSave(data)} disabled={saving}>
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Saving…" : "Save requirements"}
              </Button>

              <Button variant="secondary" className="rounded-2xl glass border-white/10" onClick={onSuggest}>
                <Wand2 className="h-4 w-4 mr-2" />
                Suggest missing
              </Button>
            </div>

            <div className="mt-4 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-4">
              <div className="text-xs text-zinc-400">Proposal Strength (mock)</div>
              <div className="mt-2 text-3xl font-semibold text-blue-200">78%</div>
              <div className="text-xs text-zinc-400 mt-1">Risk: Medium · Missing: SOC2</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
