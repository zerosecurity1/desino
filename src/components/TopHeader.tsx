"use client";

import React, { useState } from "react";

type TopHeaderProps = {
  query: string;
  resultsCount: number;
  onSearch: (q: string) => void;
  onMenuClick?: () => void;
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

export default function TopHeader({ query, resultsCount, onSearch, onMenuClick }: TopHeaderProps) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const v = value.trim();
      if (v.length > 0) onSearch(v);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[var(--background)]/90 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/75">
      {/* Mobile top bar */}
      <div className="md:hidden px-4">
        <div className="h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open menu"
              onClick={onMenuClick}
              className="p-2 rounded-md hover:bg-[var(--hover)]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <span className="font-semibold text-[var(--text)]">Design</span>
          </div>
          <button aria-label="Profile" className="p-2 rounded-full hover:bg-[var(--hover)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 3-9 6v1h18v-1c0-3-4-6-9-6Z" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>

        <div className="pb-3">
          <div className="relative w-full">
            <input
              aria-label="Search"
              placeholder="Search images, vectors, videos..."
              className="w-full h-10 rounded-md bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/60 px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKey}
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">Enter</span>
          </div>
        </div>

        <div className="pb-2 relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--surface)] text-[var(--text)] border border-[var(--line)]/60"
            aria-haspopup="listbox"
            aria-expanded={open}
          >
            Categories
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          {open && (
            <ul
              role="listbox"
              className="absolute mt-2 w-64 max-h-64 overflow-auto no-scrollbar bg-[var(--surface)] border border-[var(--line)]/60 rounded-md shadow-lg z-10"
            >
              {categories.map((c) => (
                <li key={c}>
                  <button
                    role="option"
                    onClick={() => {
                      onSearch(c.split(" ")[0].toLowerCase());
                      setOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-[var(--hover)]"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pb-3">
          <h2 className="text-sm text-[var(--muted)]">
            <span className="text-[var(--text)] font-semibold">{query || "village"}</span> {resultsCount.toLocaleString()} results
          </h2>
        </div>
      </div>

      {/* Desktop header */}
      <div className="hidden md:block">
        <div className="px-5 md:px-6">
          <div className="h-14 flex items-center gap-3">
            <div className="relative w-full">
              <input
                aria-label="Search"
                placeholder="Search images, vectors, videos..."
                className="w-full h-10 rounded-md bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/60 px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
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
                className="shrink-0 px-3 py-1.5 rounded-full border border-[var(--line)]/60 bg-[var(--chip)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {c}
              </a>
            ))}
          </div>
        </div>

        <div className="px-5 md:px-6">
          <div className="h-12 flex items-center">
            <h2 className="text-sm md:text-base text-[var(--muted)]">
              <span className="text-[var(--text)] font-semibold">{query || "village"}</span> {resultsCount.toLocaleString()} results
            </h2>
          </div>
        </div>
      </div>
    </header>
  );
}
