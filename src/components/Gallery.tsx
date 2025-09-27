"use client";

import React from "react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();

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
              onClick={() => router.push(`/item/${it.id}`)}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
