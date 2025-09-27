"use client";

import React, { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import Gallery from "../components/Gallery";
import SiteFooter from "../components/SiteFooter";
import { items } from "../data/items";

export default function HomePage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("village");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (i) => i.alt.toLowerCase().includes(q) || i.tags.some((t) => t.includes(q))
    );
  }, [query]);

  return (
    <div className="min-h-screen h-screen bg-[var(--background)] text-[var(--text)] overflow-hidden">
      <div className="flex h-full">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((v) => !v)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex-1 flex flex-col">
          <TopHeader
            query={query}
            resultsCount={filtered.length}
            onSearch={setQuery}
            onMenuClick={() => setMobileOpen(true)}
          />

          <div id="content-scroll" className="flex-1 overflow-y-auto">
            <Gallery items={filtered} />
            <SiteFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
