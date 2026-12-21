import { ArrowRight, ArrowDown } from "lucide-react";
import type { FlowNode } from "@/content/projects";

export default function FlowDiagram({ nodes }: { nodes: FlowNode[] }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch gap-2">
      {nodes.map((n, i) => {
        const last = i === nodes.length - 1;
        return (
          <li key={n.label} className="flex flex-col lg:flex-row items-center gap-2 lg:flex-1">
            <div
              className={`w-full lg:h-full flex flex-col justify-center p-4 rounded-xl border text-center ${
                last
                  ? "bg-emerald-500/10 border-emerald-500/40"
                  : i === 0
                    ? "bg-white/[0.04] border-white/15"
                    : "bg-white/[0.03] border-white/[0.08]"
              }`}
            >
              <p className={`font-semibold text-sm ${last ? "text-emerald-300" : "text-white"}`}>{n.label}</p>
              <p className="font-mono text-[11px] text-neutral-500 mt-1">{n.detail}</p>
            </div>
            {!last ? (
              <>
                <ArrowRight className="hidden lg:block w-4 h-4 text-emerald-500/60 shrink-0" />
                <ArrowDown className="lg:hidden w-4 h-4 text-emerald-500/60 shrink-0" />
              </>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
