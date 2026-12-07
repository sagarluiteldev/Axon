import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_POSITIONS } from "@/data/agencyData";
import { DiamondBullet, SectionLabel } from "@/components/ui/BrandPrimitives";

export function generateStaticParams() {
  return OPEN_POSITIONS.map((role) => ({ slug: role.slug }));
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = OPEN_POSITIONS.find((r) => r.slug === slug);
  if (!role) notFound();

  return (
    <div className="pt-32 pb-24">
      <div className="site-container max-w-[960px]">
        <Link href="/careers" className="text-[13px] text-graphite hover:text-coal">
          &larr; All Open Roles
        </Link>

        <div className="mt-6">
          <SectionLabel text={role.department} />
          <h1 className="mt-4 text-h1 text-coal">{role.title}</h1>
          <p className="mt-4 text-[17px] text-graphite leading-[160%]">{role.summary}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { k: "Location", v: role.location },
            { k: "Work Model", v: role.workModel },
            { k: "Salary", v: role.salary },
            { k: "Deadline", v: role.deadline },
          ].map((meta) => (
            <div key={meta.k} className="rounded-[12px] bg-linen p-4 border border-coal/10">
              <div className="text-[11px] uppercase text-graphite">{meta.k}</div>
              <div className="mt-1 text-[14px] text-coal font-medium">{meta.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          <div>
            <h2 className="text-h5 text-coal">What You Will Own</h2>
            <ul className="mt-4 space-y-3">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-graphite">
                  <DiamondBullet className="w-2 h-2 text-marigold mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-h5 text-coal">What We Look For</h2>
            <ul className="mt-4 space-y-3">
              {role.requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-graphite">
                  <DiamondBullet className="w-2 h-2 text-coal mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <a
            href={`mailto:careers@axon.io?subject=Application: ${encodeURIComponent(role.title)}`}
            className="inline-flex items-center gap-2 rounded-full bg-marigold text-coal px-7 py-3.5 text-[14px] font-medium"
          >
            <span>Apply via Email</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
