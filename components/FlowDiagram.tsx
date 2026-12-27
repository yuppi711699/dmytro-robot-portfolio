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
                  ? "bg-cyan-400/10 border-cyan-300/50 shadow-glow"
                  : i === 0
                    ? "bg-white/[0.05] border-cyan-100/20"
                    : "bg-[#071820]/60 border-cyan-100/10"
              }`}
            >
              <p className={`font-semibold text-sm ${last ? "text-cyan-200" : "text-white"}`}>{n.label}</p>
              <p className="font-mono text-[11px] text-neutral-500 mt-1">{n.detail}</p>
            </div>
            {!last ? (
              <>
                <ArrowRight className="hidden lg:block w-4 h-4 text-cyan-300/80 shrink-0 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]" />
                <ArrowDown className="lg:hidden w-4 h-4 text-cyan-300/80 shrink-0 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]" />
              </>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
