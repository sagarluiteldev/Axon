import { CASE_STUDIES } from "@/data/agencyData";
import { resolveLummiMedia } from "@/lib/lummi";
import { SectionLabel } from "@/components/ui/BrandPrimitives";
import { CaseStudiesGrid } from "@/components/case-studies/CaseStudiesGrid";

export default async function CaseStudiesPage() {
  const media = await resolveLummiMedia();

  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="Case Studies" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Proven performance across consumer &amp; B2B brands.
        </h1>
        <div className="mt-12">
          <CaseStudiesGrid studies={CASE_STUDIES} media={media} />
        </div>
      </section>
    </div>
  );
}
