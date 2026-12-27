"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { List, X, YoutubeLogo } from "@phosphor-icons/react";
import { BRAND_META } from "@/data/guidelines";

const NAV_ITEMS = [
  { href: "/#cek-gula", label: "Cek Gula" },
  { href: "/#daftar-monster", label: "Daftar Monster" },
  { href: "/episode", label: "Episode" },
  { href: "/panduan-orang-tua", label: "Orang Tua" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-plum-ink bg-canvas-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Brand Logo — respects >=160px wordmark rule on desktop, switches to "O" icon on narrow mobile */}
        <Link
          href="/"
          aria-label="Beranda Sugar Is Monster"
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2"
        >
          <span className="sm:hidden flex items-center gap-2">
            <img
              src="/images/logo/sugar-is-monster-icon-o.svg"
              alt=""
              width={44}
              height={44}
              aria-hidden="true"
              className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:rotate-[-6deg]"
            />
            <span className="font-display text-lg font-bold tracking-tight text-plum-ink">
              Sugar Is Monster
            </span>
          </span>
          <span className="hidden sm:block py-0.5 px-1">
            <Image
              src="/images/logo/sugar-is-monster-logo-transparent.png"
              alt="Sugar Is Monster"
              width={168}
              height={102}
              priority
              className="h-auto w-[164px] object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href === "/episode" && pathname?.startsWith("/episode")) ||
              (item.href === "/panduan-orang-tua" && pathname?.startsWith("/panduan-orang-tua"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? "border-2 border-plum-ink bg-sugar-cream text-plum-ink"
                    : "text-plum-ink/85 hover:bg-sugar-cream/80 hover:text-plum-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop YouTube CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={BRAND_META.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sim-tactile-sm inline-flex items-center gap-2 rounded-2xl border-[3px] border-plum-ink bg-wrapper-coral-dark px-4 py-2 font-display text-sm font-bold text-canvas-cream shadow-[0_4px_0_#311832]"
          >
            <YoutubeLogo size={20} weight="fill" aria-hidden="true" />
            <span>Tonton di YouTube</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="sim-tactile-sm inline-flex h-11 w-11 items-center justify-center rounded-xl border-[3px] border-plum-ink bg-sugar-cream text-plum-ink shadow-[0_3px_0_#311832] md:hidden cursor-pointer"
        >
          {menuOpen ? (
            <X size={24} weight="bold" aria-hidden="true" />
          ) : (
            <List size={24} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t-[3px] border-plum-ink bg-canvas-cream px-4 py-4 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border-2 border-plum-ink/20 bg-sugar-cream/60 px-4 py-3 font-display text-base font-bold text-plum-ink hover:border-plum-ink hover:bg-sugar-cream"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={BRAND_META.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sim-tactile-sm mt-2 inline-flex items-center justify-center gap-2 rounded-2xl border-[3px] border-plum-ink bg-wrapper-coral-dark px-4 py-3 font-display text-base font-bold text-canvas-cream shadow-[0_4px_0_#311832]"
            >
              <YoutubeLogo size={22} weight="fill" aria-hidden="true" />
              <span>Tonton Shorts di YouTube</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
