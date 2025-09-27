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

const subLinks = [
  "Freepik tools",
  "Enterprise",
  "Get in touch",
  "Cookies settings",
  "Blog",
  "Events",
];

export default function TopHeader({ query, resultsCount, onSearch, onMenuClick }: TopHeaderProps) {
  const [value, setValue] = useState(query || "");
  const [open, setOpen] = useState(false);
  const [activeCat, setActiveCat] = useState("All Images");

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
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              aria-label="Search"
              placeholder="Search for photos, vectors, illustrations..."
              className="w-full h-10 rounded-xl bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/40 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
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
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[var(--surface)] text-[var(--text)] border border-[var(--line)]/40"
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
              className="absolute mt-2 w-64 max-h-64 overflow-auto no-scrollbar bg-[var(--surface)] border border-[var(--line)]/40 rounded-md shadow-lg z-10"
            >
              {categories.map((c) => (
                <li key={c}>
                  <button
                    role="option"
                    onClick={() => {
                      setActiveCat(c);
                      const term = c.split(" ")[0].toLowerCase();
                      setValue(term);
                      onSearch(term);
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
            <div className="relative w-full flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                aria-label="Search"
                placeholder="Search for photos, vectors, illustrations..."
                className="w-full h-10 rounded-xl bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/40 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKey}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">Enter</span>
            </div>
            <div className="flex items-center gap-2">
              <button aria-label="Notifications" className="p-2 rounded-md hover:bg-[var(--hover)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14V10a6 6 0 1 0-12 0v4c0 .53-.21 1.04-.59 1.41L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9" stroke="currentColor" strokeWidth="1.8"/></svg>
              </button>
              <button aria-label="Help" className="p-2 rounded-md hover:bg-[var(--hover)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4m.1 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
              </button>
              <button className="ml-1 h-10 px-4 rounded-md bg-[var(--accent)] text-black font-medium">Upload</button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3 text-sm">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setActiveCat(c);
                  const term = c.split(" ")[0].toLowerCase();
                  setValue(term);
                  onSearch(term);
                }}
                className={
                  "shrink-0 px-4 py-2 rounded-lg font-medium " +
                  (activeCat === c
                    ? "bg-[var(--accent)] text-black"
                    : "bg-transparent text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--hover)]")
                }
              >
                {c}
              </button>
            ))}
          </div>

          <div className="h-1 flex items-center gap-2">
            <div className="h-[2px] w-full bg-[var(--accent)] rounded" />
          </div>

          <div className="flex items-center gap-6 text-xs text-[var(--muted)] py-2">
            {subLinks.map((s) => (
              <a key={s} href="#" className="hover:text-[var(--accent)]">{s}</a>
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
