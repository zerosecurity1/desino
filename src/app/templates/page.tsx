"use client";

import { useRouter } from "next/navigation";
import { items } from "../../data/items";

export default function TemplatesPage() {
  const router = useRouter();
  const covers = items.filter((i) => i.w > i.h).slice(0, 6);
  const thumbnails = items.filter((i) => i.w === i.h).slice(0, 6);
  const logos = items.filter((i) => i.w < i.h).slice(0, 6);

  return (
    <main className="px-5 md:px-6 py-6 text-[var(--text)]">
      <h1 className="text-xl font-semibold mb-6">Templates</h1>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-medium">Covers</h2>
          <button className="text-sm text-[var(--muted)] hover:text-[var(--accent)]" onClick={() => router.push("/")}>Explore all</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {covers.map((it) => (
            <button key={it.id} onClick={() => router.push(`/item/${it.id}`)} className="text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt={it.alt} className="w-full h-auto rounded-md" />
              <div className="mt-1 text-xs text-[var(--muted)]">{it.alt}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-medium">Thumbnails</h2>
          <button className="text-sm text-[var(--muted)] hover:text-[var(--accent)]" onClick={() => router.push("/")}>Explore all</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {thumbnails.map((it) => (
            <button key={it.id} onClick={() => router.push(`/item/${it.id}`)} className="text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt={it.alt} className="w-full h-auto rounded-md" />
              <div className="mt-1 text-xs text-[var(--muted)]">{it.alt}</div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-medium">Logos</h2>
          <button className="text-sm text-[var(--muted)] hover:text-[var(--accent)]" onClick={() => router.push("/")}>Explore all</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {logos.map((it) => (
            <button key={it.id} onClick={() => router.push(`/item/${it.id}`)} className="text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt={it.alt} className="w-full h-auto rounded-md" />
              <div className="mt-1 text-xs text-[var(--muted)]">{it.alt}</div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
