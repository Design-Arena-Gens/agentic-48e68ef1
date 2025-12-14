const INSIGHTS = [
  {
    title: "Exploratory charters",
    description:
      "Design purpose-driven charters aligned to customer journeys. Capture findings inline and auto-file issues.",
    action: "Download charter templates",
  },
  {
    title: "Automation guardrails",
    description:
      "Balance UI and API coverage with our recommended pyramid mix. See where flakiness could put the release at risk.",
    action: "Review guardrails",
  },
  {
    title: "Quality scorecard",
    description:
      "Summarize defect trends, escaped incidents, and confidence ratings as a single shareable report.",
    action: "Generate scorecard",
  },
];

export function QualityInsights() {
  return (
    <section className="rounded-[2.5rem] border border-foreground/10 bg-white/80 p-10 shadow-lg backdrop-blur" aria-labelledby="insights-heading">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Deliver with certainty
        </p>
        <h2 id="insights-heading" className="text-3xl font-semibold tracking-tight text-foreground">
          Embed quality practices at every stage of the product lifecycle.
        </h2>
        <p className="max-w-3xl text-base text-muted-foreground">
          Use these playbooks to accelerate onboarding, streamline reporting, and build trust in every release. Adapt them to your workflow—no vendor lock-in required.
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {INSIGHTS.map((insight) => (
          <article
            key={insight.title}
            className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-foreground/10 bg-muted/40 p-6"
          >
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">{insight.title}</h3>
              <p className="text-sm text-muted-foreground">{insight.description}</p>
            </div>
            <button className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-foreground/80 transition hover:border-foreground/40 hover:text-foreground">
              {insight.action}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
