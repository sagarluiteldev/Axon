"use client";

import { useState } from "react";
import Link from "next/link";
import type { CaseStudyItem } from "@/data/agencyData";
import { DiamondBullet } from "@/components/ui/BrandPrimitives";

export function CaseStudiesGrid({
  studies,
  media,
}: {
  studies: CaseStudyItem[];
  media: Record<string, string>;
}) {
  const categories = ["All", ...Array.from(new Set(studies.map((s) => s.category)))];
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? studies : studies.filter((s) => s.category === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full text-[13px] transition-colors ${
              selected === cat
                ? "bg-coal text-cream"
                : "bg-linen text-coal hover:bg-linen/70 border border-coal/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="group rounded-[15px] overflow-hidden bg-linen border border-coal/10 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-[240px] overflow-hidden bg-coal">
                <img
                  src={media[cs.mediaKey]}
                  alt={cs.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-coal/75 backdrop-blur-md text-cream text-[12px]">
                  <DiamondBullet className="w-2 h-2 text-marigold" />
                  {cs.category}
                </span>
              </div>
              <div className="p-6">
                <span className="text-[12px] text-graphite">{cs.date}</span>
                <h3 className="mt-2 text-h5 text-coal group-hover:text-graphite transition-colors">
                  {cs.title}
                </h3>
                <p className="mt-3 text-[14px] text-graphite leading-[155%]">{cs.metricHighlight}</p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-coal/10 flex items-center justify-between text-[13px]">
              <span className="text-coal font-medium">{cs.client}</span>
              <span className="text-marigold bg-coal px-3 py-1 rounded-full text-[12px]">View Case &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
