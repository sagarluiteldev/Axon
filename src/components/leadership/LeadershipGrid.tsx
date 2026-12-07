"use client";

import { useState } from "react";
import type { TeamMember } from "@/data/agencyData";

export function LeadershipGrid({
  members,
  media,
}: {
  members: TeamMember[];
  media: Record<string, string>;
}) {
  const [active, setActive] = useState<TeamMember | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <div
            key={member.id}
            className="rounded-[15px] bg-linen overflow-hidden border border-coal/10 flex flex-col justify-between"
          >
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-h6 text-coal">{member.name}</h3>
                <p className="text-[13px] text-graphite mt-1">{member.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(member)}
                aria-label={`View bio for ${member.name}`}
                className="w-9 h-9 rounded-full bg-marigold text-coal flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
              >
                +
              </button>
            </div>
            <div className="h-[340px] overflow-hidden flex justify-center items-end pt-2">
              <img
                src={media[member.mediaKey]}
                alt={member.name}
                className="w-[85%] max-w-[85%] h-full object-contain object-bottom"
              />
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-cream text-coal rounded-[20px] max-w-[540px] w-full p-7 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 w-9 h-9 rounded-full bg-linen flex items-center justify-center"
            >
              &times;
            </button>
            <div className="flex items-center gap-4">
              <img
                src={media[active.mediaKey]}
                alt={active.name}
                className="w-16 h-16 rounded-full bg-cream object-contain object-bottom pt-1"
              />
              <div>
                <h3 className="text-h5 text-coal">{active.name}</h3>
                <p className="text-[14px] text-graphite">{active.role}</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] text-graphite leading-[160%]">{active.bio}</p>
            <a
              href={`mailto:${active.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-marigold text-coal px-5 py-2.5 text-[14px] font-medium"
            >
              {active.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
