import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/data/agencyData";
import { resolveLummiMedia } from "@/lib/lummi";
import { PrimaryPillButton, SectionLabel } from "@/components/ui/BrandPrimitives";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();

  const media = await resolveLummiMedia();

  return (
    <article className="pt-32 pb-24">
      <div className="site-container max-w-[1120px]">
        <Link href="/case-studies" className="text-[13px] text-graphite hover:text-coal">
          &larr; Back to Case Studies
        </Link>

        <div className="mt-6">
          <SectionLabel text={study.category} />
          <h1 className="mt-4 text-h1 text-coal">{study.title}</h1>
          <div className="mt-4 flex flex-wrap gap-6 text-[14px] text-graphite">
            <span>Client: <strong className="text-coal font-medium">{study.client}</strong></span>
            <span>Industry: <strong className="text-coal font-medium">{study.industry}</strong></span>
            <span>{study.date}</span>
          </div>
        </div>

        <div className="mt-10 rounded-[15px] overflow-hidden h-[440px] bg-coal">
          <img src={media[study.mediaKey]} alt={study.title} className="w-full h-full object-cover" />
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {study.results.map((r) => (
            <div key={r.label} className="rounded-[15px] bg-coal text-cream p-6">
              <div className="text-h3 text-marigold">{r.value}</div>
              <div className="mt-2 text-[13px] text-cream/70">{r.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-[15px] bg-linen p-8">
            <h2 className="text-h5 text-coal">The Challenge</h2>
            <p className="mt-4 text-[15px] text-graphite leading-[165%]">{study.challenge}</p>
          </div>
          <div className="rounded-[15px] bg-linen p-8">
            <h2 className="text-h5 text-coal">Our Approach</h2>
            <p className="mt-4 text-[15px] text-graphite leading-[165%]">{study.approach}</p>
          </div>
        </div>

        <div className="mt-14">
          <PrimaryPillButton href="/contact" label="Build a Similar System" variant="marigold" />
        </div>
      </div>
    </article>
  );
}
