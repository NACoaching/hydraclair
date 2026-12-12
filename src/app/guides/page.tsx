import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { formatFrenchDate, getCategoryBySlug, guides } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";

const pageUrl = `${SITE_CONFIG.domain}/guides`;

export const metadata: Metadata = {
  title: "Guides & comparatifs filtration d'eau domestique 2026",
  description:
    "Tous nos guides techniques sur la filtration d'eau : osmoseurs sans réservoir, filtres robinet anti-PFAS, alternatives Berkey, carafes et douche.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Guides & comparatifs filtration d'eau | HydraClair",
    description:
      "Comparatifs BOFU, duels techniques et arbres de décision par logement.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: "Guides filtration d'eau HydraClair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs
        items={[{ label: "Accueil", href: "/" }, { label: "Guides" }]}
      />

      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{guides.length} guides comparatifs vérifiés</span>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F4C5C] sm:text-4xl">
          Tous nos guides de filtration d&apos;eau
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          Comparatifs par usage (locataire sans perçage, budget sous 100 €, eau
          de douche), duels techniques et sélections vérifiées avec coût réel
          des cartouches.
        </p>
      </header>

      <div className="mt-6">
        <AffiliateDisclaimer />
      </div>

      <section className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => {
          const cat = getCategoryBySlug(guide.categorySlug);
          return (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0EA5A4] hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={guide.image}
                  alt={guide.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                    <span className="rounded-full bg-[#E6F7F7] px-2.5 py-0.5 font-bold text-[#0F4C5C]">
                      {cat?.shortName ?? "Guide"}
                    </span>
                    <span>
                      {guide.readingTime} · {formatFrenchDate(guide.updatedAt)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-bold leading-snug text-[#0F4C5C] group-hover:text-[#0B8786]">
                    {guide.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {guide.directAnswer}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5A4]">
                  Lire le comparatif
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
