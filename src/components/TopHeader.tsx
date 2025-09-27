"use client";

import React, { useState } from "react";

type TopHeaderProps = {
  query: string;
  resultsCount: number;
  onSearch: (q: string) => void;
};

const categories = [
  "All Images",
  "Vectors",
  "Illustrations",
  "Photos",
  "Icons",
  "Videos",
  "PSD",
  "Templates",
  "More",
];

export default function TopHeader({ query, resultsCount, onSearch }: TopHeaderProps) {
  const [value, setValue] = useState("");

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const v = value.trim();
      if (v.length > 0) onSearch(v);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/80">
      <div className="px-5 md:px-6 border-b border-[var(--line)]">
        <div className="h-14 flex items-center gap-3">
          <div className="relative w-full">
            <input
              aria-label="Search"
              placeholder="Search images, vectors, videos..."
              className="w-full h-10 rounded-md bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)] px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKey}
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">Enter</span>
          </div>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-3 text-sm">
          {categories.map((c) => (
            <a
              key={c}
              href="#"
              className="shrink-0 px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--chip)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {c}
            </a>
          ))}
        </div>
      </div>

      <div className="px-5 md:px-6 border-b border-[var(--line)]">
        <div className="h-12 flex items-center">
          <h2 className="text-sm md:text-base text-[var(--muted)]">
            <span className="text-[var(--text)] font-semibold">{query || "village"}</span> {resultsCount.toLocaleString()} results
          </h2>
        </div>
      </div>
    </header>
  );
}
