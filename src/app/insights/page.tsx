import { INSIGHTS } from "@/data/agencyData";
import { resolveLummiMedia } from "@/lib/lummi";
import { SectionLabel } from "@/components/ui/BrandPrimitives";
import { InsightsGrid } from "@/components/insights/InsightsGrid";

export default async function InsightsPage() {
  const media = await resolveLummiMedia();

  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="News & Insights" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Field notes on attribution, creative velocity, and scale.
        </h1>
        <div className="mt-12">
          <InsightsGrid articles={INSIGHTS} media={media} />
        </div>
      </section>
    </div>
  );
}
