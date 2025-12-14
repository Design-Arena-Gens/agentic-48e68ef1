import { FeatureGrid } from "./components/FeatureGrid";
import { Hero } from "./components/Hero";
import { QualityInsights } from "./components/QualityInsights";
import { TestPlanBuilder } from "./components/TestPlanBuilder";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-16 sm:py-24">
      <Hero />
      <FeatureGrid />
      <TestPlanBuilder />
      <QualityInsights />
      <footer className="pb-6 pt-4 text-center text-xs text-muted-foreground">
        Built with ❤️ for modern software teams making testing a strategic advantage.
      </footer>
    </main>
  );
}
