import { SectionLabel } from "@/components/ui/BrandPrimitives";

export default function TermsOfUsePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="site-container max-w-[780px]">
        <SectionLabel text="Legal" />
        <h1 className="mt-4 text-h1 text-coal">Terms of Use</h1>
        <div className="mt-8 space-y-5 text-[15px] text-graphite leading-[170%]">
          <p>
            All benchmarks, case study figures, and editorial resources published on this website are provided for informational purposes. Client engagements are governed by separate written statements of work.
          </p>
          <p>
            All site code, visual systems, and original creative assets remain the property of Axon unless transferred under a client agreement.
          </p>
        </div>
      </div>
    </div>
  );
}
