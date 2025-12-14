export type MetricHighlightProps = {
  label: string;
  value: string;
  caption: string;
};

export function MetricHighlight({ label, value, caption }: MetricHighlightProps) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{caption}</p>
    </div>
  );
}
