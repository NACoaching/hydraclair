import Link from "next/link";
import { Droplets, SlidersHorizontal } from "lucide-react";
import { categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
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

          <Link
            href="/calculateur-filtration"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C5C] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A3642] transition-colors shadow-sm"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
            <span>Calculateur</span>
          </Link>
        </div>

        <nav
          aria-label="Rayons mobiles"
          className="flex gap-2 overflow-x-auto pb-2.5 pt-1 lg:hidden"
        >
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorie/${cat.slug}`}
              className="shrink-0 rounded-full border border-slate-200 bg-[#F7FAFC] px-3 py-1 text-xs font-semibold text-[#0F4C5C] hover:border-[#0EA5A4]"
            >
              {cat.shortName}
            </Link>
          ))}
          <Link
            href="/guides"
            className="shrink-0 rounded-full border border-[#0EA5A4] bg-[#E6F7F7] px-3 py-1 text-xs font-bold text-[#0F4C5C]"
          >
            Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}
