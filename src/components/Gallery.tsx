"use client";

import React from "react";

export type GalleryItem = {
  id: string;
  src: string;
  w: number;
  h: number;
  tags: string[];
  alt: string;
};

type GalleryProps = {
  items: GalleryItem[];
};

export default function Gallery({ items }: GalleryProps) {
  return (
    <section aria-label="Gallery" className="px-5 md:px-6 py-4">
      <div className="columns-1 sm:columns-2 md:columns-3 gap-3">
        {items.map((it) => (
          <figure key={it.id} className="mb-3 break-inside-avoid rounded-md overflow-hidden bg-[var(--surface)] border border-[var(--line)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${it.src}`}
              width={it.w}
              height={it.h}
              alt={it.alt}
              className="w-full h-auto block"
              loading="lazy"
            />
            <figcaption className="p-2 text-xs text-[var(--muted)]">
              {it.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
