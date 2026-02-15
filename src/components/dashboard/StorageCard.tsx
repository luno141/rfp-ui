import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function StorageCard({ used, total }: { used: number; total: number }) {
  const pct = Math.round((used / total) * 100);

  return (
    <Card className="glass soft-shadow rounded-3xl border-white/10">
      <CardContent className="p-5">
        <div className="font-semibold">Storage</div>
        <div className="text-xs text-zinc-400 mt-1">
          {used} GB used of {total} GB
        </div>
        <div className="mt-4">
          <Progress value={pct} />
        </div>
        <div className="mt-3 text-xs text-blue-300/80">{pct}% utilized</div>
      </CardContent>
    </Card>
  );
}
