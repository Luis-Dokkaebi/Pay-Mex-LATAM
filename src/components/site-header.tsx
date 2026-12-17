"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/nav";

const PRIMARY = ["/", "/platform", "/energy", "/sites", "/investment", "/capital", "/investor-room"];

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const primary = NAV.filter((n) => PRIMARY.includes(n.href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image src="/brand/paymex-isotipo-white.png" alt="" width={20} height={27} priority />
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-[0.18em]">PAY MEX</span>
            <span className="block font-mono text-[9px] tracking-[0.2em] text-muted">LATAM DIGITAL INFRASTRUCTURE</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {primary.map((n) => {
            const isActive = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-sm px-2.5 py-1.5 text-[13px] transition-colors ${
                  isActive ? "bg-panel-2 text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link
            href="/dashboard"
            className="ml-2 rounded-sm border border-volt/60 px-3 py-1.5 text-[13px] text-fg transition-colors hover:bg-volt-soft"
          >
            Demo dashboard
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-sm border border-line-strong px-3 py-1.5 font-mono text-xs tracking-wider lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? "CLOSE" : "MENU"}
        </button>
        <button
          type="button"
          className="hidden rounded-sm border border-line-strong px-3 py-1.5 font-mono text-xs tracking-wider text-muted hover:text-fg lg:block"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((v) => !v)}
        >
          ALL
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-nav" aria-label="All sections" className="border-t border-line bg-ink">
          <ul className="mx-auto grid max-w-6xl gap-px px-5 py-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className="flex gap-3 rounded-sm px-3 py-3 hover:bg-panel"
                >
                  <span className="w-6 font-mono text-xs text-volt">{n.n}</span>
                  <span>
                    <span className="block text-sm">{n.label}</span>
                    <span className="block text-xs text-muted">{n.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
