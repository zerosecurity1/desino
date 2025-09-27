"use client";

import React from "react";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
};

function NavIcon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-[var(--accent)]"
    >
      <path d={path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navItems = [
  { label: "Home", icon: "M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z" },
  { label: "Trending", icon: "M3 13c3-6 6-6 9 0s6 6 9 0" },
  { label: "Collections", icon: "M4 6h12a2 2 0 0 1 2 2v10H6a2 2 0 0 1-2-2V6Zm2 0V4h12v2" },
  { label: "Favorites", icon: "m12 21-1.45-1.32C6 15.36 3 12.28 3 8.5A4.5 4.5 0 0 1 7.5 4c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 19.5 4 4.5 4.5 0 0 1 24 8.5c0 3.78-3 6.86-7.55 11.18L12 21Z" },
  { label: "Settings", icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8.94 3a1 1 0 0 1 .06 1.9l-1.62.6c-.15.6-.37 1.17-.66 1.7l.83 1.56a1 1 0 0 1-1.28 1.37l-1.7-.63c-.5.32-1.03.58-1.6.78l-.26 1.8a1 1 0 0 1-1 .84h-2a1 1 0 0 1-1-.84l-.26-1.8c-.57-.2-1.1-.46-1.6-.78l-1.7.63a1 1 0 0 1-1.28-1.37l.83-1.56a8.1 8.1 0 0 1-.66-1.7l-1.62-.6A1 1 0 0 1 3.06 11l1.62-.6c.15-.6.37-1.17.66-1.7l-.83-1.56A1 1 0 0 1 5.79 5.8l1.7.63c.5-.32 1.03-.58 1.6-.78l.26-1.8A1 1 0 0 1 10.35 3h2a1 1 0 0 1 1 .84l.26 1.8c.57.2 1.1.46 1.6.78l1.7-.63a1 1 0 0 1 1.28 1.37l-.83 1.56c.29.53.51 1.1.66 1.7l1.62.6Z" },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen = false, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={
          "hidden md:block sticky left-0 top-0 h-screen bg-[var(--sidebar)] text-[var(--text)] border-r border-[var(--line)] transition-[width] duration-300 ease-in-out z-40 " +
          (collapsed ? "w-[72px]" : "w-[256px]")
        }
        aria-label="Primary"
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 h-14 border-b border-[var(--line)]">
            <div className="flex items-center gap-2">
              <span className="inline-block w-6 h-6 rounded-sm bg-[var(--accent)]" aria-hidden />
              {!collapsed && <span className="font-semibold">DesignHub</span>}
            </div>
            <button
              onClick={onToggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="rounded-md p-2 hover:bg-[var(--hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d={collapsed ? "M9 18l6-6-6-6" : "M15 6l-6 6 6 6"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <nav className="py-3 px-1">
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <li key={item.label}>
                  <a
                    href="#"
                    className={
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors " +
                      (i === 0
                        ? "bg-[var(--accent)] text-black hover:bg-[var(--accent)]"
                        : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]") +
                      (collapsed ? " justify-center" : " justify-start")
                    }
                  >
                    <NavIcon path={item.icon} />
                    {!collapsed && <span>{item.label}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {!collapsed && (
            <div className="mt-auto px-3 pb-4">
              <div className="rounded-md bg-[var(--hover)] p-3 flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full bg-[var(--accent)]" aria-hidden />
                <div className="text-xs leading-tight">
                  <div className="text-[var(--text)]/90">Design Pro</div>
                  <div className="text-[var(--muted)]">Premium Member</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile drawer */}
      <aside
        className={
          (mobileOpen ? "block" : "hidden") +
          " md:hidden fixed left-0 top-0 h-screen w-[272px] bg-[var(--sidebar)] text-[var(--text)] border-r border-[var(--line)] z-50"
        }
        aria-label="Primary mobile"
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-[var(--line)]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-6 h-6 rounded-sm bg-[var(--accent)]" aria-hidden />
            <span className="font-semibold">DesignHub</span>
          </div>
          <button
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-md p-2 hover:bg-[var(--hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="py-3">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]">
                  <NavIcon path={item.icon} />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay */}
      {mobileOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={onCloseMobile}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}
    </>
  );
}
