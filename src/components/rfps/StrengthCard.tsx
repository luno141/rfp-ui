import { Card, CardContent } from "@/components/ui/card";

export function StrengthCard() {
  return (
    <Card className="glass soft-shadow rounded-3xl border-white/10">
      <CardContent className="p-5">
        <div className="font-semibold">Proposal Strength</div>

        <div className="mt-4 text-3xl text-blue-300 font-bold">82%</div>
        <div className="text-sm text-zinc-400 mt-1">
          Risk: Medium · Missing: SOC2
        </div>

        <div className="mt-4 text-xs text-zinc-400">
          Based on past projects & compliance coverage
        </div>
      </CardContent>
    </Card>
  );
}
