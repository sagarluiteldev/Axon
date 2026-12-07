"use client";

import { useState } from "react";
import Link from "next/link";
import type { InsightArticle } from "@/data/agencyData";

export function InsightsGrid({
  articles,
  media,
}: {
  articles: InsightArticle[];
  media: Record<string, string>;
}) {
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? articles : articles.filter((a) => a.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 mb-10">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full text-[13px] transition-colors ${
              cat === c ? "bg-coal text-cream" : "bg-linen text-coal border border-coal/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="group rounded-[15px] bg-linen overflow-hidden border border-coal/10 flex flex-col justify-between"
          >
            <div>
              <div className="h-[220px] bg-coal overflow-hidden">
                <img
                  src={media[article.mediaKey]}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-[12px] text-graphite">
                  <span className="text-coal font-medium">{article.category}</span>
                  <span>&bull;</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-3 text-h6 text-coal group-hover:text-graphite transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-[14px] text-graphite leading-[155%]">{article.excerpt}</p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-coal/10 flex justify-between text-[12px] text-graphite">
              <span>{article.author}</span>
              <span>{article.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
