"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type PipelineStep = {
  key: string;
  title: string;
  desc?: string;
  status: "done" | "active" | "todo";
};

export function PipelineStepper({ steps }: { steps: PipelineStep[] }) {
  return (
    <div className="glass soft-shadow rounded-3xl border border-white/10 p-5">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-semibold">Processing pipeline</div>
          <div className="text-xs text-zinc-400 mt-1">We show progress so users trust the system.</div>
        </div>
        <div className="text-xs text-blue-300/80">Live</div>
      </div>

      <div className="mt-5 space-y-3">
        {steps.map((s, idx) => (
          <div key={s.key} className="flex gap-3 items-start">
            {/* icon */}
            <div className="mt-[2px]">
              {s.status === "done" ? (
                <CheckCircle2 className="h-5 w-5 text-blue-300" />
              ) : s.status === "active" ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                >
                  <Loader2 className="h-5 w-5 text-blue-400" />
                </motion.div>
              ) : (
                <div className="h-5 w-5 rounded-full border border-white/15 bg-white/5" />
              )}
            </div>

            {/* content */}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className={cn("text-sm font-medium", s.status === "todo" && "text-zinc-300")}>
                  {idx + 1}. {s.title}
                </div>
                <div className="text-xs text-zinc-500">
                  {s.status === "done" ? "Done" : s.status === "active" ? "Running" : "Queued"}
                </div>
              </div>
              {s.desc ? <div className="text-xs text-zinc-400 mt-1">{s.desc}</div> : null}

              {/* animated progress bar for active */}
              {s.status === "active" ? (
                <div className="mt-3 h-2 rounded-full bg-white/6 overflow-hidden border border-white/10">
                  <motion.div
                    className="h-full bg-blue-500/60"
                    initial={{ width: "10%" }}
                    animate={{ width: ["10%", "75%", "45%", "92%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
