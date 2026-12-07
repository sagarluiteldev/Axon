import { resolveLummiMedia } from "@/lib/lummi";
import { PrimaryPillButton, SectionLabel } from "@/components/ui/BrandPrimitives";

export default async function CompanyPage() {
  const media = await resolveLummiMedia();

  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="Our Agency" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Built to make marketing accountable to net revenue.
        </h1>
        <p className="mt-6 text-[18px] text-graphite max-w-[54ch] leading-[155%]">
          Axon operates across New York and London as a senior team of performance strategists, conversion designers, and analytics engineers.
        </p>

        <div className="mt-10 md:mt-14 rounded-[15px] overflow-hidden h-[240px] sm:h-[340px] md:h-[420px] bg-coal relative">
          <img src={media.companyHero} alt="Axon Studio" className="w-full h-full object-cover opacity-85" />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: "01", title: "Margin Over Vanity", desc: "Every bidding model and creative sprint optimizes for net contribution margin rather than inflated in platform attribution." },
            { num: "02", title: "Weekly Shipping Cadence", desc: "Creative angles, landing pages, and lifecycle experiments deploy weekly instead of sitting in quarterly decks." },
            { num: "03", title: "Client Owned Infrastructure", desc: "All server side tracking containers, SQL warehouses, and raw creative systems belong strictly to your brand." },
          ].map((p) => (
            <div key={p.num} className="rounded-[15px] bg-linen p-7 border border-coal/10">
              <span className="inline-flex w-9 h-9 rounded-[7px] bg-marigold text-coal items-center justify-center text-[13px] font-medium">
                {p.num}
              </span>
              <h2 className="mt-5 text-h5 text-coal">{p.title}</h2>
              <p className="mt-3 text-[15px] text-graphite leading-[160%]">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <PrimaryPillButton href="/contact" label="Work With Us" variant="marigold" />
        </div>
      </section>
    </div>
  );
}
