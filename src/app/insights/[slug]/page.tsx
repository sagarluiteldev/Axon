import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS } from "@/data/agencyData";
import { resolveLummiMedia } from "@/lib/lummi";
import { SectionLabel } from "@/components/ui/BrandPrimitives";

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) notFound();

  const media = await resolveLummiMedia();

  return (
    <article className="pt-32 pb-24">
      <div className="site-container max-w-[820px]">
        <Link href="/insights" className="text-[13px] text-graphite hover:text-coal">
          &larr; All Insights
        </Link>
        <div className="mt-6">
          <SectionLabel text={article.category} />
          <h1 className="mt-4 text-h1 text-coal">{article.title}</h1>
          <div className="mt-4 flex gap-4 text-[13px] text-graphite">
            <span>By {article.author}</span>
            <span>&bull;</span>
            <span>{article.date}</span>
            <span>&bull;</span>
            <span>{article.readTime}</span>
          </div>
        </div>

        <div className="mt-10 rounded-[15px] overflow-hidden h-[380px] bg-coal">
          <img src={media[article.mediaKey]} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="mt-10 space-y-6 text-[17px] leading-[170%] text-coal/90">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
