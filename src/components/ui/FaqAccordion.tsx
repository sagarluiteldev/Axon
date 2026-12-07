"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/agencyData";
import { DiamondBullet } from "@/components/ui/BrandPrimitives";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="divide-y divide-coal/10 border-y border-coal/10">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left"
            >
              <span className="text-[18px] text-coal font-medium">{item.question}</span>
              <DiamondBullet
                className={`w-2.5 h-2.5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "text-marigold scale-110" : "text-coal/30"
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden text-[15px] leading-[160%] text-graphite pr-8">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
