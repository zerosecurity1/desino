"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Sidebar from "../../components/Sidebar";
import TopHeader from "../../components/TopHeader";
import Gallery from "../../components/Gallery";
import SiteFooter from "../../components/SiteFooter";
import { items } from "../../data/items";

export default function ExplorePage() {
  const router = useRouter();
  const search = useSearchParams();
  const initial = search.get("q") || "village";

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState(initial);

  useEffect(() => {
    const q = search.get("q");
    if (q && q !== query) setQuery(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (i) => i.alt.toLowerCase().includes(q) || i.tags.some((t) => t.includes(q))
    );
  }, [query]);

  const handleSearch = (q: string) => {
    setQuery(q);
    const url = q ? `/explore?q=${encodeURIComponent(q)}` : "/explore";
    router.push(url);
  };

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
            onSearch={handleSearch}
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
