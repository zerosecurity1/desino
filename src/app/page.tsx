"use client";

import React, { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import TopHeader from "../components/TopHeader";
import Gallery from "../components/Gallery";
import SiteFooter from "../components/SiteFooter";
import { items } from "../data/items";

const allItems: GalleryItem[] = [
  { id: "1", src: "https://picsum.photos/seed/1001/900/600", w: 900, h: 600, tags: ["village", "nature", "landscape"], alt: "Village landscape - horizontal" },
  { id: "2", src: "https://picsum.photos/seed/1002/600/900", w: 600, h: 900, tags: ["portrait", "people"], alt: "Portrait - vertical" },
  { id: "3", src: "https://picsum.photos/seed/1003/700/700", w: 700, h: 700, tags: ["square", "city"], alt: "City square" },
  { id: "4", src: "https://picsum.photos/seed/1004/1000/650", w: 1000, h: 650, tags: ["mountains", "nature"], alt: "Mountain range" },
  { id: "5", src: "https://picsum.photos/seed/1005/650/1000", w: 650, h: 1000, tags: ["architecture", "vertical"], alt: "Tall building" },
  { id: "6", src: "https://picsum.photos/seed/1006/800/800", w: 800, h: 800, tags: ["square", "texture"], alt: "Texture square" },
  { id: "7", src: "https://picsum.photos/seed/1007/900/600", w: 900, h: 600, tags: ["sea", "beach", "horizontal"], alt: "Sea and beach" },
  { id: "8", src: "https://picsum.photos/seed/1008/600/900", w: 600, h: 900, tags: ["forest", "trees"], alt: "Forest trail" },
  { id: "9", src: "https://picsum.photos/seed/1009/700/700", w: 700, h: 700, tags: ["animal", "wildlife"], alt: "Wildlife" },
  { id: "10", src: "https://picsum.photos/seed/1010/1100/700", w: 1100, h: 700, tags: ["city", "night"], alt: "City at night" },
  { id: "11", src: "https://picsum.photos/seed/1011/700/1100", w: 700, h: 1100, tags: ["portrait", "fashion"], alt: "Fashion portrait" },
  { id: "12", src: "https://picsum.photos/seed/1012/800/800", w: 800, h: 800, tags: ["food", "square"], alt: "Food flatlay" },
  { id: "13", src: "https://picsum.photos/seed/1013/950/650", w: 950, h: 650, tags: ["travel", "landscape"], alt: "Travel scene" },
  { id: "14", src: "https://picsum.photos/seed/1014/650/950", w: 650, h: 950, tags: ["street", "vertical"], alt: "Street vertical" },
  { id: "15", src: "https://picsum.photos/seed/1015/750/750", w: 750, h: 750, tags: ["art", "pattern"], alt: "Art pattern" },
  { id: "16", src: "https://picsum.photos/seed/1016/1000/650", w: 1000, h: 650, tags: ["desert", "sand"], alt: "Desert dune" },
  { id: "17", src: "https://picsum.photos/seed/1017/650/1000", w: 650, h: 1000, tags: ["architecture", "interior"], alt: "Interior space" },
  { id: "18", src: "https://picsum.photos/seed/1018/800/800", w: 800, h: 800, tags: ["technology", "square"], alt: "Tech square" },
  { id: "19", src: "https://picsum.photos/seed/1019/900/600", w: 900, h: 600, tags: ["river", "horizontal"], alt: "Calm river" },
  { id: "20", src: "https://picsum.photos/seed/1020/600/900", w: 600, h: 900, tags: ["forest", "vertical"], alt: "Forest canopy" },
  { id: "21", src: "https://picsum.photos/seed/1021/700/700", w: 700, h: 700, tags: ["minimal", "square"], alt: "Minimal square" },
  { id: "22", src: "https://picsum.photos/seed/1022/1050/700", w: 1050, h: 700, tags: ["ocean", "landscape"], alt: "Ocean waves" },
  { id: "23", src: "https://picsum.photos/seed/1023/700/1050", w: 700, h: 1050, tags: ["portrait", "creative"], alt: "Creative portrait" },
  { id: "24", src: "https://picsum.photos/seed/1024/800/800", w: 800, h: 800, tags: ["square", "color"], alt: "Color splash" },
  { id: "25", src: "https://picsum.photos/seed/1025/950/650", w: 950, h: 650, tags: ["village", "nature"], alt: "Village road" },
  { id: "26", src: "https://picsum.photos/seed/1026/650/950", w: 650, h: 950, tags: ["fashion", "editorial"], alt: "Editorial look" },
  { id: "27", src: "https://picsum.photos/seed/1027/750/750", w: 750, h: 750, tags: ["object", "square"], alt: "Object" },
  { id: "28", src: "https://picsum.photos/seed/1028/1000/650", w: 1000, h: 650, tags: ["landscape", "sunset"], alt: "Sunset field" },
  { id: "29", src: "https://picsum.photos/seed/1029/650/1000", w: 650, h: 1000, tags: ["city", "vertical"], alt: "City tower" },
  { id: "30", src: "https://picsum.photos/seed/1030/800/800", w: 800, h: 800, tags: ["village", "square"], alt: "Village square" },
];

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
