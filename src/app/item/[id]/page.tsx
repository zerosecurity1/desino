"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "../../../components/Sidebar";
import TopHeader from "../../../components/TopHeader";
import SiteFooter from "../../../components/SiteFooter";
import { items } from "../../../data/items";

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params?.id) ? params?.id[0] : (params?.id as string);
  const item = items.find((i) => i.id === id);

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  if (!item) {
    return (
      <div className="min-h-screen h-screen flex items-center justify-center text-[var(--text)]">
        <div className="text-center">
          <p className="text-lg">Item not found.</p>
          <button className="mt-4 px-4 py-2 rounded-md bg-[var(--accent)] text-black" onClick={() => router.push("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  const handleDownload = async () => {
    const res = await fetch(item.src);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.alt.replace(/\s+/g, "-").toLowerCase()}-${item.id}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen h-screen bg-[var(--background)] text-[var(--text)] overflow-hidden">
      <div className="flex h-full">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

        <div className="flex-1 flex flex-col">
          <TopHeader query={item.tags[0] || ""} resultsCount={0} onSearch={(q) => router.push(`/?q=${encodeURIComponent(q)}`)} onMenuClick={() => setMobileOpen(true)} />

          <div id="content-scroll" className="flex-1 overflow-y-auto">
            <main className="px-5 md:px-6 py-6 grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.alt} className="w-full h-auto max-h-screen object-contain rounded-lg border border-[var(--line)]/40" />
              </div>
              <aside className="lg:col-span-4 space-y-4">
                <div>
                  <h1 className="text-lg md:text-xl font-semibold">{item.alt}</h1>
                  <p className="text-sm text-[var(--muted)]">ID #{item.id}</p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--surface)] border border-[var(--line)]/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.authorAvatar} alt={item.authorName} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-medium">{item.authorName}</div>
                    <div className="text-xs text-[var(--muted)]">Contributor</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleDownload} className="flex-1 h-10 rounded-md bg-[var(--accent)] text-black font-medium">Download</button>
                  <button onClick={() => router.push("/how-to-use")} className="h-10 px-4 rounded-md bg-[var(--surface)] border border-[var(--line)]/40">How to use</button>
                </div>
                <div>
                  <h2 className="text-sm font-semibold mb-2">Details</h2>
                  <ul className="text-sm text-[var(--muted)] grid grid-cols-2 gap-y-2">
                    <li>Resolution: {item.w}×{item.h}</li>
                    <li>Orientation: {item.w > item.h ? "Horizontal" : item.w < item.h ? "Vertical" : "Square"}</li>
                    <li>Tags: {item.tags.join(", ")}</li>
                    <li>License: Free personal use</li>
                  </ul>
                </div>
              </aside>
            </main>
            <section className="px-5 md:px-6 pb-10">
              <h3 className="text-sm font-semibold mb-3">Related</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {items.slice(0, 6).filter((i) => i.id !== item.id).map((rel) => (
                  <button key={rel.id} onClick={() => router.push(`/item/${rel.id}`)} className="text-left group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={rel.src} alt={rel.alt} className="w-full h-auto rounded-md" />
                    <div className="mt-1 text-xs text-[var(--muted)] group-hover:text-[var(--text)]">{rel.alt}</div>
                  </button>
                ))}
              </div>
            </section>
            <SiteFooter />
          </div>
        </div>
      </div>
    </div>
  );
}
