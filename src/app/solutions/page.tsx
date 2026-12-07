import { SOLUTIONS } from "@/data/agencyData";
import { DiamondBullet, PrimaryPillButton, SectionLabel } from "@/components/ui/BrandPrimitives";

export default function SolutionsPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="Services & Capabilities" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Five connected disciplines under one revenue roof.
        </h1>

        <div className="mt-14 space-y-6">
          {SOLUTIONS.map((sol, idx) => (
            <div
              key={sol.id}
              className="rounded-[15px] bg-linen p-7 md:p-10 border border-coal/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex px-3 py-1 rounded-[7px] bg-marigold text-coal text-[12px] font-medium">
                  0{idx + 1}
                </span>
                <h2 className="mt-4 text-h4 text-coal">{sol.title}</h2>
                <p className="mt-3 text-[15px] text-graphite leading-[160%]">{sol.description}</p>
              </div>
              <div className="lg:col-span-4 space-y-3 pt-2">
                {sol.deliverables.map((d) => (
                  <div key={d} className="flex items-center gap-3 text-[14px] text-coal">
                    <DiamondBullet className="w-2 h-2 text-marigold shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end justify-between gap-4">
                <div className="rounded-[10px] bg-coal text-cream px-4 py-3 text-[13px]">
                  <span className="text-cream/60 block text-[11px]">Benchmark</span>
                  <span className="text-marigold font-medium">{sol.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <PrimaryPillButton href="/contact" label="Request a Custom Scope" variant="marigold" />
        </div>
      </section>
    </div>
  );
}
