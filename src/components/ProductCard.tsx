import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import type { Product } from "@/types";
import { SITE_CONFIG } from "@/config/site";
import { AmazonButton } from "./AmazonButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#0F4C5C] px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {product.roleBadge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4]">
          {product.brand}
        </p>
        <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-base font-bold leading-snug text-[#0F4C5C]">
          <Link href={`/${product.slug}`} className="hover:underline">
            {product.shortName}
          </Link>
        </p>

        <div className="mt-3 rounded-lg bg-[#F7FAFC] px-3 py-2 border border-slate-200/70">
          <p className="text-sm font-bold text-[#0F4C5C]">{product.budgetRange}</p>
          <p className="text-[11px] text-slate-500">
            {SITE_CONFIG.budgetDisclaimer}
          </p>
        </div>

        <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
          {product.keyStrengths.map((strength) => (
            <li key={strength} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]"
                aria-hidden="true"
              />
              <span>{strength}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
          {product.cardSpecs.map((spec) => (
            <p key={spec} className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>{spec}</span>
            </p>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2.5 pt-2">
          <AmazonButton
            href={product.amazonUrl}
            label="Voir le prix sur Amazon.fr"
            fullWidth
            size="sm"
          />
          <Link
            href={`/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0F4C5C] hover:border-[#0EA5A4] hover:bg-[#E6F7F7]/50 transition-colors"
          >
            <span>Fiche technique complète</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
