import { RefreshCw } from "lucide-react";
import { cn } from "../../_lib/utils";
import type { FlowContent, FlowOutcome } from "@/data/cases";

const outcomeStyles: Record<FlowOutcome["kind"], string> = {
  ok: "border-link-hover text-link-hover",
  wait: "border-content-2 text-content-2",
  review: "border-dashed border-content-1 text-content-1",
};

export default function PaymentFlow({ flow }: { flow: FlowContent }) {
  return (
    <section className="mb-12 md:mb-16" aria-labelledby="flow">
      <h2
        id="flow"
        className="mb-6 text-sm font-bold uppercase tracking-widest text-link-hover"
      >
        {flow.title}
      </h2>

      <ol className="relative">
        {flow.steps.map((step, i) => {
          const isLast = i === flow.steps.length - 1;
          return (
            <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-9 bottom-1 w-px -translate-x-1/2 bg-border/40"
                />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-link-hover bg-background font-ms-dos text-lg text-link-hover"
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="font-bold text-main-title">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-content-2">
                  {step.text}
                </p>
                {step.outcomes && (
                  <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    {step.outcomes.map((o) => (
                      <li
                        key={o.label}
                        className={cn(
                          "rounded border px-3 py-1 text-sm",
                          outcomeStyles[o.kind]
                        )}
                      >
                        {o.label}
                      </li>
                    ))}
                  </ul>
                )}
                {step.branch && (
                  <p className="mt-3 rounded border border-dashed border-content-1 px-3 py-2 text-sm text-content-1">
                    ↳ {step.branch}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex gap-3 rounded border border-border/40 bg-background-secondary/20 p-4">
        <RefreshCw
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-link-hover"
        />
        <div>
          <h3 className="font-bold text-main-title">{flow.reconcileTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-content-2">
            {flow.reconcileText}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-content-1">{flow.note}</p>
    </section>
  );
}
