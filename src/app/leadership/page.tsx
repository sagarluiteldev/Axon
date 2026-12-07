import { TEAM_MEMBERS } from "@/data/agencyData";
import { resolveLummiMedia } from "@/lib/lummi";
import { SectionLabel } from "@/components/ui/BrandPrimitives";
import { LeadershipGrid } from "@/components/leadership/LeadershipGrid";

export default async function LeadershipPage() {
  const media = await resolveLummiMedia();

  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="Leadership Team" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Senior operators leading every client account.
        </h1>
        <div className="mt-14">
          <LeadershipGrid members={TEAM_MEMBERS} media={media} />
        </div>
      </section>
    </div>
  );
}
