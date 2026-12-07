import { FAQS } from "@/data/agencyData";
import { SectionLabel } from "@/components/ui/BrandPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionLabel text="Contact" />
            <h1 className="mt-4 text-display text-coal">Start a project.</h1>
            <p className="mt-5 text-[16px] text-graphite leading-[160%] max-w-[40ch]">
              Share your target markets and current acquisition setup. We will send back a clear 90 day roadmap before you commit.
            </p>
            <div className="mt-10 space-y-4 text-[14px]">
              <div>
                <span className="text-graphite block text-[12px]">Email</span>
                <a href="mailto:hello@axon.io" className="text-coal font-medium">
                  hello@axon.io
                </a>
              </div>
              <div>
                <span className="text-graphite block text-[12px]">Phone</span>
                <a href="tel:+12128943120" className="text-coal font-medium">
                  +1 (212) 894-3120
                </a>
              </div>
              <div>
                <span className="text-graphite block text-[12px]">Studios</span>
                <span className="text-coal">New York &amp; London</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="mt-24 max-w-[820px]">
          <SectionLabel text="Frequently Asked Questions" />
          <h2 className="mt-3 text-h2 text-coal mb-8">Common questions before kickoff.</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
