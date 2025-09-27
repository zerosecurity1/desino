"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import { items } from "../data/items";

const categories = [
  "All Images",
  "Vectors",
  "Illustrations",
  "Photos",
  "Icons",
  "Videos",
  "PSD",
  "Templates",
];

export default function LandingPage() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const featured = items.slice(0, 6);

  const submit = () => {
    const q = value.trim();
    if (q) router.push(`/explore?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text)]">
      <header className="sticky top-0 z-30 bg-[var(--background)]/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-block w-7 h-7 rounded-md bg-[var(--accent)]" aria-hidden />
            <span className="font-semibold">DesignHub</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm text-[var(--muted)]">
            <Link href="/explore" className="hover:text-[var(--text)]">Explore</Link>
            <Link href="/templates" className="hover:text-[var(--text)]">Templates</Link>
            <Link href="/how-to-use" className="hover:text-[var(--text)]">How to use</Link>
            <a href="#footer" className="hover:text-[var(--text)]">Contact</a>
            <button className="ml-2 h-9 px-4 rounded-md bg-[var(--accent)] text-black font-medium">Get started</button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,212,0,0.15),transparent_60%)]" aria-hidden />
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-14 md:py-20 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Discover high‑quality covers, thumbnails, logos and more</h1>
            <p className="text-[var(--muted)] mb-6">Search millions of creative assets. Free and premium resources for your next project.</p>
            <div className="relative max-w-3xl mx-auto">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                aria-label="Search"
                placeholder="Search for photos, vectors, illustrations..."
                className="w-full h-12 rounded-xl bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/40 pl-10 pr-24 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
              />
              <button onClick={submit} className="absolute right-2 top-1/2 -translate-y-1/2 h-9 px-4 rounded-md bg-[var(--accent)] text-black font-medium">Search</button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm">
              {categories.map((c) => (
                <button key={c} onClick={() => router.push(`/explore?q=${encodeURIComponent(c.split(" ")[0].toLowerCase())}`)} className="px-3 py-1.5 rounded-full text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--hover)]">{c}</button>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 md:px-6 py-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Featured assets</h2>
            <Link href="/explore" className="text-sm text-[var(--muted)] hover:text-[var(--accent)]">Explore all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {featured.map((it) => (
              <Link key={it.id} href={`/item/${it.id}`} className="group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt={it.alt} className="w-full h-auto rounded-lg" />
                <div className="mt-2 text-sm text-[var(--muted)] group-hover:text-[var(--text)]">{it.alt}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 md:px-6 py-10">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-[var(--line)]/40 p-5 bg-[var(--surface)]">
              <h3 className="font-semibold mb-1">Covers</h3>
              <p className="text-sm text-[var(--muted)] mb-3">Eye‑catching social and channel covers to boost your brand.</p>
              <Link href="/templates" className="text-sm text-[var(--accent)]">Browse covers →</Link>
            </div>
            <div className="rounded-lg border border-[var(--line)]/40 p-5 bg-[var(--surface)]">
              <h3 className="font-semibold mb-1">Thumbnails</h3>
              <p className="text-sm text-[var(--muted)] mb-3">Ready‑to‑use YouTube and video thumbnails to grow views.</p>
              <Link href="/templates" className="text-sm text-[var(--accent)]">Browse thumbnails →</Link>
            </div>
            <div className="rounded-lg border border-[var(--line)]/40 p-5 bg-[var(--surface)]">
              <h3 className="font-semibold mb-1">Logos</h3>
              <p className="text-sm text-[var(--muted)] mb-3">Clean, modern logo ideas and editable PSD/ZIP packs.</p>
              <Link href="/templates" className="text-sm text-[var(--accent)]">Browse logos →</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
