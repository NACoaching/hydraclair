import Link from "next/link";
import { Droplets } from "lucide-react";
import { categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-[#0F4C5C] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0EA5A4]/20 text-[#0EA5A4]">
                <Droplets className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              Guides techniques indépendants sur la filtration d&apos;eau
              domestique : osmoseurs sous-évier, filtres sur robinet, fontaines
              par gravité, carafes et filtres de douche.
            </p>
            <p className="mt-4 rounded-lg border border-white/15 bg-white/5 p-3 text-xs leading-relaxed text-slate-200">
              {SITE_CONFIG.affiliateDisclosure}
            </p>
          </div>

          <div>
            <p className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold uppercase tracking-wider text-[#5EEAD4]">
              Rayons &amp; Outil
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categorie/${cat.slug}`}
                    className="text-slate-200 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/guides"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Tous les guides comparatifs
                </Link>
              </li>
              <li>
                <Link
                  href="/calculateur-filtration"
                  className="font-semibold text-[#5EEAD4] hover:text-white transition-colors"
                >
                  Calculateur de filtration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold uppercase tracking-wider text-[#5EEAD4]">
              Informations
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/a-propos" className="text-slate-200 hover:text-white">
                  À propos &amp; Méthodologie
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-200 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-slate-200 hover:text-white"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="text-slate-200 hover:text-white"
                >
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.publishedYear} {SITE_CONFIG.name} — Tous droits
            réservés.
          </p>
          <p>{SITE_CONFIG.availabilityNotice}</p>
        </div>
      </div>
    </footer>
  );
}
