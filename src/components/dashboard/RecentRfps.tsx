"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

type Rfp = { id: string; name: string; status: string; updated: string };

function statusVariant(status: string) {
  if (status.toLowerCase().includes("ready")) return "default";
  if (status.toLowerCase().includes("processing")) return "secondary";
  return "outline";
}

export function RecentRfps({ items }: { items: Rfp[] }) {
  return (
    <Card className="glass soft-shadow shine rounded-3xl border-white/10">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">Recent RFPs</div>
            <div className="text-xs text-zinc-400 mt-1">Track status and jump back into flow</div>
          </div>
          <Badge className="bg-blue-500/15 text-blue-200 border border-blue-400/20">Live</Badge>
        </div>

        <div className="mt-4 space-y-2">
          {items.map((r) => (
            <Link
              key={r.id}
              href={`/rfps/${r.id}/processing`}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 hover:bg-white/6 transition px-4 py-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{r.name}</div>
                <div className="text-xs text-zinc-400 mt-1">{r.updated}</div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={statusVariant(r.status)} className="border-white/15">
                  {r.status}
                </Badge>
                <ChevronRight className="h-4 w-4 text-zinc-400" />
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
