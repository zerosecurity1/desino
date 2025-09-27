import React from "react";

export default function SiteFooter() {
  return (
    <footer id="footer" className="px-5 md:px-6 pt-10 pb-12 text-sm text-[var(--muted)]">
      <div className="border-t border-[var(--line)]/60 pt-8" />
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-5 py-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-6 h-6 rounded-md bg-[var(--accent)]" aria-hidden />
            <span className="text-[var(--text)] font-semibold">DesignHub</span>
          </div>
          <p className="text-xs">Creative assets for covers, thumbnails, logos and more.</p>
        </div>
        <div>
          <h3 className="text-[var(--text)] font-semibold mb-2">Product</h3>
          <nav className="flex flex-col gap-1">
            {[
              "Explore",
              "Templates",
              "AI Image Generator",
              "AI Video Generator",
              "Pricing",
            ].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-[var(--text)] font-semibold mb-2">Resources</h3>
          <nav className="flex flex-col gap-1">
            {["How to use", "Help center", "Blog", "Events", "Search trends"].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-[var(--text)] font-semibold mb-2">Company</h3>
          <nav className="flex flex-col gap-1">
            {["About us", "Careers", "Enterprise", "Get in touch"].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-[var(--text)] font-semibold mb-2">Stay updated</h3>
          <div className="relative">
            <input placeholder="Your email" className="w-full h-10 rounded-md bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--muted)] border border-[var(--line)]/40 pl-3 pr-24 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"/>
            <button className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3 rounded-md bg-[var(--accent)] text-black">Subscribe</button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <button className="p-2 rounded-md hover:bg-[var(--hover)]" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.3c0 .3 0 .6.1.9A11.6 11.6 0 0 1 3 5.3a4.1 4.1 0 0 0 1.3 5.5c-.6 0-1.2-.2-1.7-.5v.1c0 2 1.5 3.7 3.4 4.1-.4.1-.8.2-1.3.2-.3 0-.6 0-.9-.1.6 1.8 2.3 3.2 4.3 3.2A8.3 8.3 0 0 1 2 19.5a11.7 11.7 0 0 0 6.3 1.9c7.6 0 11.7-6.3 11.7-11.7v-.5c.8-.5 1.4-1.2 2-1.9Z" stroke="currentColor" strokeWidth="1.2"/></svg>
            </button>
            <button className="p-2 rounded-md hover:bg-[var(--hover)]" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor"/><circle cx="12" cy="12" r="4" stroke="currentColor"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>
            </button>
            <button className="p-2 rounded-md hover:bg-[var(--hover)]" aria-label="Dribbble">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor"/><path d="M3 12h18M12 3c3.5 3.5 6 8 7 14M5 19c3-3 8-5 14-4" stroke="currentColor"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 pt-4 border-t border-[var(--line)]/60">
        <p className="text-xs">Copyright © 2010-2025 DesignHub Company S.L. All rights reserved.</p>
        <div className="flex items-center gap-2 text-xs">
          <select className="bg-[var(--surface)] border border-[var(--line)]/40 rounded-md h-8 px-2">
            <option>English</option>
            <option>Español</option>
            <option>Français</option>
            <option>Deutsch</option>
          </select>
        </div>
      </div>
    </footer>
  );
}
