import Link from "next/link";
import { OPEN_POSITIONS } from "@/data/agencyData";
import { SectionLabel } from "@/components/ui/BrandPrimitives";

export default function CareersPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="site-container">
        <SectionLabel text="Careers" />
        <h1 className="mt-4 text-display text-coal max-w-[16ch]">
          Join a team measured by real revenue impact.
        </h1>

        <div className="mt-14 divide-y divide-coal/10 border-y border-coal/10">
          {OPEN_POSITIONS.map((role) => (
            <Link
              key={role.slug}
              href={`/careers/${role.slug}`}
              className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-linen/50 transition-colors px-3 rounded-[10px]"
            >
              <div className="lg:col-span-5">
                <h2 className="text-h5 text-coal">{role.title}</h2>
                <p className="mt-3 text-[14px] text-graphite leading-[155%]">{role.summary}</p>
              </div>
              <div className="lg:col-span-3 text-[13px] space-y-1.5">
                <div><span className="text-graphite">Department:</span> {role.department}</div>
                <div><span className="text-graphite">Location:</span> {role.location}</div>
                <div><span className="text-graphite">Model:</span> {role.workModel}</div>
              </div>
              <div className="lg:col-span-3 text-[13px] space-y-1.5">
                <div><span className="text-graphite">Level:</span> {role.experience}</div>
                <div><span className="text-graphite">Salary:</span> {role.salary}</div>
                <div><span className="text-graphite">Deadline:</span> {role.deadline}</div>
              </div>
              <div className="lg:col-span-1 flex lg:justify-end">
                <span className="w-10 h-10 rounded-full bg-marigold text-coal flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
