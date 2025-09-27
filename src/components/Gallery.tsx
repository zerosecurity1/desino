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
  const scrollToFooter = () => {
    const scroller = document.getElementById("content-scroll");
    if (scroller) {
      scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
    } else {
      document.getElementById("site-footer")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section aria-label="Gallery" className="px-5 md:px-6 py-4">
      <div className="columns-1 sm:columns-2 md:columns-3 gap-3">
        {items.map((it) => (
          <figure key={it.id} className="mb-3 break-inside-avoid rounded-md overflow-hidden bg-[var(--surface)] shadow-sm shadow-black/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${it.src}`}
              width={it.w}
              height={it.h}
              alt={it.alt}
              className="w-full h-auto block transition-transform duration-200 ease-out hover:scale-[1.015] cursor-pointer"
              loading="lazy"
              onClick={scrollToFooter}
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
