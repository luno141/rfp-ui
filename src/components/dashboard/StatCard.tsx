import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="glass soft-shadow rounded-3xl border-white/10">
      <CardContent className="p-5">
        <div className="text-xs text-zinc-400">{label}</div>
        <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
        <div className="mt-3 h-[1px] bg-white/10" />
        <div className="mt-3 text-xs text-blue-300/80">Trending upward</div>
      </CardContent>
    </Card>
  );
}
