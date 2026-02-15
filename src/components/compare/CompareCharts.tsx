"use client"

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

type Row = { name: string; principal: number; gains: number; timeDays: number }

const COLORS = ["#60a5fa", "#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#fb7185"]

function formatNumber(n: number) {
  return new Intl.NumberFormat("en-IN").format(Math.round(n))
}

function formatDays(n: number) {
  return `${Math.round(n)}d`
}

function pct(part: number, total: number) {
  if (!total) return "0%"
  return `${Math.round((part / total) * 100)}%`
}

function MetricDonut({
  title,
  subtitle,
  unit,
  rows,
  dataKey,
}: {
  title: string
  subtitle: string
  unit: "money" | "days"
  rows: Row[]
  dataKey: keyof Row
}) {
  const data = rows.map((r) => ({
    name: r.name,
    value: Number(r[dataKey]),
  }))

  const total = data.reduce((acc, d) => acc + d.value, 0)

  return (
    <div className="glass soft-shadow shine rounded-3xl border border-white/10 p-6 lift">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xl font-semibold text-zinc-100">{title}</div>
          <div className="mt-1 text-sm text-zinc-400">{subtitle}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/3 px-3 py-2 text-xs text-zinc-300">
          Total:{" "}
          <span className="text-blue-200">
            {unit === "days" ? formatDays(total) : formatNumber(total)}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-5 gap-5 items-center">
        {/* Donut */}
        <div className="lg:col-span-2 h-[260px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={78}
                outerRadius={110}
                paddingAngle={2}
                stroke="rgba(255,255,255,0.10)"
                strokeWidth={1}
                // CLEAN: no outer labels to avoid clutter
                labelLine={false}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} fillOpacity={0.88} />
                ))}
              </Pie>

              <Tooltip
                formatter={(v: any) =>
                  unit === "days" ? formatDays(Number(v)) : formatNumber(Number(v))
                }
                labelFormatter={(label) => `File: ${label}`}
                contentStyle={{
                  background: "rgba(2,6,23,0.92)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: "14px",
                  color: "#e4e4e7",
                }}
                itemStyle={{ color: "#e4e4e7" }}
                labelStyle={{ color: "#a1a1aa" }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center text */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="text-xs text-zinc-400">Total</div>
              <div className="text-2xl font-semibold text-blue-200">
                {unit === "days" ? formatDays(total) : formatNumber(total)}
              </div>
              <div className="text-xs text-zinc-500 mt-1">across {data.length} PDFs</div>
            </div>
          </div>
        </div>

        {/* Legend / values (clean + readable) */}
        <div className="lg:col-span-3 space-y-2">
          <div className="text-sm font-semibold text-zinc-200">Breakdown</div>

          <div className="space-y-2">
            {data.map((d, i) => (
              <div
                key={d.name}
                className="rounded-2xl border border-white/10 bg-white/3 px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <div className="min-w-0">
                    <div className="text-sm text-zinc-100 truncate">{d.name}</div>
                    <div className="text-xs text-zinc-500">
                      {pct(d.value, total)} of total
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-blue-200">
                    {unit === "days" ? formatDays(d.value) : formatNumber(d.value)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-zinc-500 pt-2">
            Tip: When backend connects, these values will come from extracted metrics per PDF.
          </div>
        </div>
      </div>
    </div>
  )
}

export function CompareCharts({ rows }: { rows: Row[] }) {
  return (
    <div className="space-y-6">
      <MetricDonut
        title="Gains"
        subtitle="Distribution of expected gains across selected PDFs."
        unit="money"
        rows={rows}
        dataKey="gains"
      />

      <MetricDonut
        title="Principal Amount"
        subtitle="How the baseline/principal splits across PDFs."
        unit="money"
        rows={rows}
        dataKey="principal"
      />

      <MetricDonut
        title="Time"
        subtitle="Timeline distribution (in days)."
        unit="days"
        rows={rows}
        dataKey="timeDays"
      />
    </div>
  )
}
