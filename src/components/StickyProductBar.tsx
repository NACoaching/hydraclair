"use client";

import { AmazonButton } from "./AmazonButton";

interface StickyProductBarProps {
  shortName: string;
  budgetRange: string;
  amazonUrl: string;
}

export function StickyProductBar({
  shortName,
  budgetRange,
  amazonUrl,
}: StickyProductBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[#0F4C5C]">
            {shortName}
          </p>
          <p className="text-[11px] font-medium text-slate-600">
            {budgetRange} (indicatif)
          </p>
        </div>
        <div className="shrink-0">
          <AmazonButton href={amazonUrl} label="Voir sur Amazon" size="sm" />
        </div>
      </div>
    </div>
  );
}
