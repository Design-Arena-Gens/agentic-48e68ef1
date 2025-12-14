type Feature = {
  title: string;
  summary: string;
  items: string[];
};

const FEATURES: Feature[] = [
  {
    title: "Risk-based planning",
    summary:
      "Score requirements by impact, complexity, and historical bug density to focus testing where it matters most.",
    items: [
      "Weighted scoring tuned to your product pillars",
      "Auto-suggested test types (functional, exploratory, chaos)",
      "Regulatory safeguard bundles for fintech & health",
    ],
  },
  {
    title: "Unified coverage",
    summary:
      "Pull in automation results, exploratory notes, and release criteria from your existing tooling.",
    items: [
      "Integrations with Cypress, Playwright, TestRail",
      "Auto-sync Jira stories and link traceability",
      "Coverage spotlight cards for leadership status updates",
    ],
  },
  {
    title: "Continuous readiness",
    summary:
      "Track quality signals in real time and understand the blast radius before every deploy.",
    items: [
      "Quality gates aligned to product milestones",
      "Defect clustering to surface root causes instantly",
      "Smart alerts inside Slack and MS Teams",
    ],
  },
];

export function FeatureGrid() {
  return (
    <section className="rounded-[2.5rem] bg-white/80 p-10 shadow-lg backdrop-blur" aria-labelledby="feature-grid-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            What makes TestLab different
          </p>
          <h2 id="feature-grid-heading" className="text-3xl font-semibold tracking-tight text-foreground">
            Test orchestration designed for high-performing product teams.
          </h2>
          <p className="text-base text-muted-foreground">
            Combine automation, exploratory, and regression insight without hopping between spreadsheets and docs.
          </p>
        </div>
        <span className="rounded-full border border-accent/20 px-4 py-2 text-sm text-accent">
          ISO 25010 aligned
        </span>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-white/85 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.summary}</p>
            <ul className="mt-2 space-y-2 text-sm text-foreground/80">
              {feature.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
