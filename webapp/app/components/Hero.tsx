import Link from "next/link";
import { MetricHighlight } from "./MetricHighlight";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/80 px-8 py-16 shadow-lg backdrop-blur-md transition hover:shadow-xl">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Testing command center
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Align product, design, and engineering with a living test strategy.
          </h1>
          <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
            TestLab translates product goals into measurable test coverage so you can release with confidence.
            Generate risk-based plans, monitor readiness, and keep every stakeholder in sync.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#builder"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-foreground/90"
            >
              Build a test plan
            </Link>
            <Link
              href="#coverage"
              className="inline-flex items-center justify-center rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground/80 transition hover:border-foreground/40 hover:text-foreground"
            >
              View coverage insights
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <MetricHighlight
            label="Release readiness"
            value="92%"
            caption="Automated from unit, integration, and exploratory coverage."
          />
          <MetricHighlight
            label="Escaped defects"
            value="-48%"
            caption="Reduction quarter-over-quarter after introducing TestLab checkpoints."
          />
          <MetricHighlight
            label="Cycle time"
            value="1.8d"
            caption="Average time from feature complete to release go/no-go decisions."
          />
          <MetricHighlight
            label="Team alignment"
            value="3 squads"
            caption="Product, QA, and platform collaborate in a single workspace."
          />
        </div>
      </div>
      <div className="pointer-events-none absolute -right-44 top-12 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-12 h-72 w-72 rounded-full bg-success/20 blur-3xl" />
    </section>
  );
}
