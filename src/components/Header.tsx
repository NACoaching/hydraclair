"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  Droplets,
  Menu,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRowRef = useRef<HTMLElement | null>(null);

  const scrollPillsRight = () => {
    if (pillRowRef.current) {
      pillRowRef.current.scrollBy({ left: 160, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-15 items-center justify-between gap-3 sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0F4C5C] hover:opacity-90 transition-opacity"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F4C5C] text-[#0EA5A4] shadow-sm">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-tight text-[#0F4C5C]">
                {SITE_CONFIG.name}
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                Filtration d&apos;eau &amp; osmose
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 lg:flex"
          >
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categorie/${cat.slug}`}
                className="rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-700 hover:bg-[#E6F7F7] hover:text-[#0F4C5C] transition-colors"
              >
                {cat.shortName}
              </Link>
            ))}
            <Link
              href="/guides"
              className="rounded-lg px-2.5 py-2 text-sm font-bold text-[#0F4C5C] hover:bg-[#E6F7F7] transition-colors"
            >
              Guides
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/calculateur-filtration"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C5C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0A3642] transition-colors shadow-sm sm:px-4 sm:text-sm"
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[#0EA5A4] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span>Calculateur</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F7FAFC] text-[#0F4C5C] hover:border-[#0EA5A4] transition-colors lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Barre de raccourcis mobile avec indicateur de défilement */}
      <div className="relative border-t border-slate-100 bg-[#F7FAFC]/80 lg:hidden">
        <nav
          ref={pillRowRef}
          aria-label="Rayons mobiles"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-2 pr-12"
        >
          <Link
            href="/guides"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#0EA5A4]/50 bg-[#E6F7F7] px-3 py-1 text-xs font-bold text-[#0F4C5C]"
          >
            <BookOpen className="h-3 w-3 text-[#0EA5A4]" aria-hidden="true" />
            <span>Guides</span>
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorie/${cat.slug}`}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F4C5C] shadow-[0_1px_2px_rgba(15,76,92,0.04)] hover:border-[#0EA5A4]"
            >
              {cat.shortName}
            </Link>
          ))}
        </nav>

        <div className="pointer-events-none absolute bottom-0 right-0 top-0 flex items-center bg-gradient-to-l from-[#F7FAFC] via-[#F7FAFC]/90 to-transparent pl-6 pr-2.5">
          <button
            type="button"
            onClick={scrollPillsRight}
            aria-label="Faire défiler les rayons"
            className="pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F4C5C] shadow-sm"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Menu tiroir mobile */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Rayons filtration
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categorie/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-slate-200 bg-[#F7FAFC] px-3 py-2.5 text-xs font-semibold text-[#0F4C5C] hover:border-[#0EA5A4]"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3">
            <Link
              href="/guides"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-[#E6F7F7] px-3.5 py-2.5 text-xs font-bold text-[#0F4C5C]"
            >
              <span>Tous les guides comparatifs (9)</span>
              <ChevronRight className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
            </Link>
            <Link
              href="/a-propos"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              À propos &amp; Méthodologie
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
