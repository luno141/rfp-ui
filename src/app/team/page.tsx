import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const members = [
  { name: "Vikrant", role: "Owner" },
  { name: "Ansh", role: "Member" },
  { name: "Shagun", role: "Member" },
  { name: "Subhana", role: "Member" },
]

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="glass soft-shadow shine rounded-3xl p-6 border border-white/10 lift">
        <div className="text-sm text-zinc-400">Team</div>
        <div className="mt-1 text-2xl font-semibold">Members</div>
        <div className="mt-2 text-sm text-zinc-400">
          Collaboration UI now. Backend invites/roles later.
        </div>
      </div>

      <Card className="glass soft-shadow shine rounded-3xl border-white/10 lift">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {members.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-white/10 bg-white/3 p-4 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-zinc-100">{m.name}</div>
                  <div className="text-xs text-zinc-400 mt-1">{m.role}</div>
                </div>
                <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20 rounded-full">
                  Active
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
