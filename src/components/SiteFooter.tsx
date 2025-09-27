import React from "react";

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="px-5 md:px-6 pt-8 pb-10 text-sm text-[var(--muted)]">
      <div className="border-t border-[var(--line)] pt-6 grid gap-3 md:grid-cols-3">
        <div className="space-y-2">
          <h3 className="text-[var(--text)] font-semibold">AI Suite</h3>
          <nav className="flex flex-wrap gap-2">
            {[
              "AI Assistant",
              "AI Image Generator",
              "AI Video Generator",
              "AI Voice Generator",
              "API",
              "Android",
              "iOS",
              "All Freepik tools",
              "Get started",
              "Pricing",
              "Sell content",
              "Enterprise",
              "FAQ",
              "AI Suite documentation",
            ].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
        <div className="space-y-2">
          <h3 className="text-[var(--text)] font-semibold">Legal</h3>
          <nav className="flex flex-wrap gap-2">
            {["Terms of use", "Privacy policy", "Cookies policy", "Cookies settings"].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
        <div className="space-y-2">
          <h3 className="text-[var(--text)] font-semibold">Company</h3>
          <nav className="flex flex-wrap gap-2">
            {[
              "About us",
              "Careers",
              "Search trends",
              "Blog",
              "Events",
              "Magnific",
              "Slidesgo",
              "Help center",
              "Get in touch",
              "English",
            ].map((l) => (
              <a key={l} href="#" className="hover:text-[var(--accent)]">{l}</a>
            ))}
          </nav>
        </div>
      </div>
      <p className="mt-6 text-xs">
        Copyright © 2010-2025 Desino Company S.L. All rights reserved.
      </p>
    </footer>
  );
}
