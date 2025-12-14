"use client";

import { FormEvent, useMemo, useState } from "react";

type TestStatus = "Planned" | "In Progress" | "Passed" | "Blocked";

type TestCase = {
  id: number;
  title: string;
  area: string;
  type: string;
  owner: string;
  confidence: number;
  status: TestStatus;
  notes?: string;
};

const TEST_TYPES = ["Automation", "Regression", "Exploratory", "Non-functional"];
const AREAS = [
  "Authentication",
  "Payments",
  "Onboarding",
  "Performance",
  "Accessibility",
  "Release smoke",
];
const OWNERS = ["QA", "Engineering", "Product", "Release"];

let testIdCounter = 4;

const INITIAL_TESTS: TestCase[] = [
  {
    id: 1,
    title: "Critical auth flow regression",
    area: "Authentication",
    type: "Regression",
    owner: "QA",
    confidence: 4,
    status: "In Progress",
    notes: "Focus on passwordless + MFA fallback",
  },
  {
    id: 2,
    title: "Load spike at checkout",
    area: "Payments",
    type: "Non-functional",
    owner: "Engineering",
    confidence: 3,
    status: "Planned",
    notes: "Profile DB contention above 5k RPS",
  },
  {
    id: 3,
    title: "Exploratory: onboarding edge cases",
    area: "Onboarding",
    type: "Exploratory",
    owner: "Product",
    confidence: 5,
    status: "Passed",
    notes: "Document gaps in customer notes",
  },
];

export function TestPlanBuilder() {
  const [tests, setTests] = useState<TestCase[]>(INITIAL_TESTS);
  const [draft, setDraft] = useState<Omit<TestCase, "id">>({
    title: "",
    area: AREAS[0],
    type: TEST_TYPES[0],
    owner: OWNERS[0],
    confidence: 3,
    status: "Planned",
    notes: "",
  });

  const readinessScore = useMemo(() => {
    if (!tests.length) return 0;
    const weights = { Passed: 1, "In Progress": 0.6, Planned: 0.35, Blocked: 0.1 } satisfies Record<
      TestStatus,
      number
    >;
    const total = tests.reduce((sum, test) => sum + weights[test.status] * test.confidence, 0);
    const max = tests.reduce((sum, test) => sum + test.confidence, 0);
    return Math.round((total / max) * 100);
  }, [tests]);

  const coverageByType = useMemo(() => {
    const base = new Map<string, number>();
    TEST_TYPES.forEach((type) => base.set(type, 0));
    for (const test of tests) {
      base.set(test.type, (base.get(test.type) ?? 0) + 1);
    }
    return Array.from(base.entries());
  }, [tests]);

  const blockers = tests.filter((test) => test.status === "Blocked");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.title.trim();
    if (!trimmed) return;

    setTests((prev) => [
      {
        id: testIdCounter++,
        ...draft,
        title: trimmed,
        notes: draft.notes?.trim() || undefined,
      },
      ...prev,
    ]);
    setDraft((prev) => ({ ...prev, title: "", notes: "", status: "Planned", confidence: 3 }));
  };

  const handleStatusChange = (id: number, status: TestStatus) => {
    setTests((prev) => prev.map((test) => (test.id === id ? { ...test, status } : test)));
  };

  return (
    <section
      id="builder"
      className="rounded-[2.5rem] border border-white/70 bg-white/90 p-10 shadow-xl backdrop-blur"
      aria-labelledby="test-plan-builder-heading"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Interactive test plan
          </p>
          <h2 id="test-plan-builder-heading" className="text-3xl font-semibold tracking-tight text-foreground">
            Capture scenarios in seconds and see readiness instantly.
          </h2>
          <p className="text-base text-muted-foreground">
            Add scenarios, assign ownership, and calibrate confidence to generate a living coverage score card.
            The readiness indicator weights progress by risk to highlight where support is needed.
          </p>
        </div>
        <div className="grid gap-3 rounded-3xl border border-foreground/10 bg-foreground/5 p-6 text-sm text-foreground">
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-muted-foreground">Release readiness</span>
            <span className="text-2xl font-semibold text-foreground">{readinessScore}%</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Coverage tracked tests</span>
            <span className="font-semibold">{tests.length}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Active blockers</span>
            <span className="font-semibold text-destructive">{blockers.length}</span>
          </div>
        </div>
      </div>

      <form
        className="mt-10 grid gap-4 rounded-3xl border border-foreground/10 bg-muted/40 p-6 text-sm text-foreground"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Scenario title</span>
            <input
              className="rounded-2xl border border-foreground/15 bg-white px-4 py-3 outline-none transition focus:border-foreground/40"
              placeholder="e.g. Retry payment with expired card"
              value={draft.title}
              onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Area</span>
            <select
              className="rounded-2xl border border-foreground/15 bg-white px-3 py-3 outline-none transition focus:border-foreground/40"
              value={draft.area}
              onChange={(event) => setDraft((prev) => ({ ...prev, area: event.target.value }))}
            >
              {AREAS.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Type</span>
            <select
              className="rounded-2xl border border-foreground/15 bg-white px-3 py-3 outline-none transition focus:border-foreground/40"
              value={draft.type}
              onChange={(event) => setDraft((prev) => ({ ...prev, type: event.target.value }))}
            >
              {TEST_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-[repeat(4,minmax(0,1fr))]">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Owner</span>
            <select
              className="rounded-2xl border border-foreground/15 bg-white px-3 py-3 outline-none transition focus:border-foreground/40"
              value={draft.owner}
              onChange={(event) => setDraft((prev) => ({ ...prev, owner: event.target.value }))}
            >
              {OWNERS.map((owner) => (
                <option key={owner}>{owner}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Confidence weight</span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={draft.confidence}
              className="accent-foreground"
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, confidence: Number(event.target.value) }))
              }
            />
            <span className="rounded-full bg-white px-3 py-1 text-center text-xs text-muted-foreground">
              Risk multiplier: {draft.confidence}x
            </span>
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Notes</span>
            <textarea
              rows={3}
              className="rounded-2xl border border-foreground/15 bg-white px-3 py-3 outline-none transition focus:border-foreground/40"
              placeholder="Edge cases, data setup, expected telemetry..."
              value={draft.notes}
              onChange={(event) => setDraft((prev) => ({ ...prev, notes: event.target.value }))}
            />
          </label>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs text-muted-foreground">
            Tip: pair Blocked tests with product owners to unblock before release check-ins.
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent/90"
          >
            Add to plan
          </button>
        </div>
      </form>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl border border-foreground/10 bg-white">
          <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Scenario</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Owner</th>
                <th className="px-5 py-3 font-medium">Confidence</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((test, index) => (
                <tr
                  key={test.id}
                  className={index % 2 === 0 ? "bg-white" : "bg-muted/35"}
                >
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-foreground">{test.title}</p>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{test.area}</p>
                    {test.notes && (
                      <p className="mt-2 text-xs text-muted-foreground">{test.notes}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 align-top text-foreground/80">{test.type}</td>
                  <td className="px-5 py-4 align-top text-foreground/80">{test.owner}</td>
                  <td className="px-5 py-4 align-top text-foreground/80">{test.confidence}x</td>
                  <td className="px-5 py-4 align-top">
                    <select
                      value={test.status}
                      onChange={(event) => handleStatusChange(test.id, event.target.value as TestStatus)}
                      className="rounded-full border border-foreground/15 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-foreground/80 outline-none transition focus:border-foreground/40"
                      aria-label={`Update status for ${test.title}`}
                    >
                      <option>Planned</option>
                      <option>In Progress</option>
                      <option>Passed</option>
                      <option>Blocked</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside
          id="coverage"
          className="flex flex-col gap-5 rounded-3xl border border-foreground/10 bg-white/80 p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-foreground">Coverage mix</h3>
          <div className="space-y-3">
            {coverageByType.map(([type, total]) => {
              const percent = tests.length ? Math.round((total / tests.length) * 100) : 0;
              return (
                <div key={type} className="space-y-2">
                  <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted-foreground">
                    <span>{type}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-accent transition-[width]"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rounded-2xl border border-foreground/10 bg-muted/40 p-4 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">
              Release checklist
            </p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-success" aria-hidden />
                <span>Critical regression paths validated and signed off.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-success" aria-hidden />
                <span>Performance targets met within SLO guardrails.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-destructive" aria-hidden />
                <span>Blockers resolved or accepted by product owner.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
