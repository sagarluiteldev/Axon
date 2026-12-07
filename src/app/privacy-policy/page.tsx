import { SectionLabel } from "@/components/ui/BrandPrimitives";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="site-container max-w-[780px]">
        <SectionLabel text="Legal" />
        <h1 className="mt-4 text-h1 text-coal">Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-[15px] text-graphite leading-[170%]">
          <p>
            Axon processes contact details submitted through our project inquiry and recruitment forms solely to respond to your request and evaluate partnership fit.
          </p>
          <p>
            We never sell personal information to third parties. You may request access, correction, or deletion of your data at any time by writing to hello@axon.io.
          </p>
        </div>
      </div>
    </div>
  );
}
