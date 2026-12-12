import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  categories,
  formatFrenchDate,
  getCategoryBySlug,
  getGuideBySlug,
  getProductsByCategory,
} from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { CategoryFilterGrid } from "@/components/CategoryFilterGrid";
import { FaqSection } from "@/components/FaqSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  const url = `${SITE_CONFIG.domain}/categorie/${category.slug}`;
  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url,
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.domain}${category.image}`,
          alt: category.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_CONFIG.domain}${category.image}`],
    },
  };
}

const categoryGuideAnchors: Record<string, Record<string, string>> = {
  "osmoseurs-sous-evier": {
    "meilleur-osmoseur-sous-evier-sans-reservoir":
      "guide complet des osmoseurs sans réservoir",
    "waterdrop-g3p600-vs-g3p800": "duel détaillé Waterdrop G3P600 vs G3P800",
    "osmose-inverse-vs-ultrafiltration":
      "différences entre osmose inverse et ultrafiltration",
  },
  "filtres-robinet": {
    "filtre-eau-robinet-anti-pfas-pesticides":
      "choisir un filtre sur robinet anti-pesticides",
    "meilleur-filtre-eau-locataire-sans-percage":
      "filtrer l'eau en location sans travaux",
    "meilleur-filtre-eau-moins-de-100-euros":
      "comparatif filtration d'eau sous 100 euros",
  },
  "filtres-gravite": {
    "filtre-eau-gravite-alternatives-berkey":
      "comparatif des alternatives au filtre Berkey",
    "meilleur-filtre-eau-locataire-sans-percage":
      "filtrer son eau sans perçage ni plomberie",
  },
  "carafes-filtrantes": {
    "meilleure-carafe-filtrante-verre-sans-bpa":
      "comparatif des carafes filtrantes en verre",
    "meilleur-filtre-eau-moins-de-100-euros":
      "meilleurs filtres à eau petit budget",
  },
  "filtres-douche": {
    "meilleur-filtre-douche-anti-calcaire-peau-sensible":
      "guide des filtres de douche contre le calcaire",
    "meilleur-filtre-eau-moins-de-100-euros":
      "solutions de filtration d'eau à budget maîtrisé",
  },
};

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryProducts = getProductsByCategory(category.slug);
  const relatedGuides = category.relatedGuideSlugs
    .map((gSlug) => getGuideBySlug(gSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: category.name },
        ]}
      />

      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
          Rayon filtration domestique · Mis à jour le{" "}
          {formatFrenchDate(category.updatedAt)}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F4C5C] sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          {category.heroIntro}
        </p>
        <p className="mt-3 rounded-xl bg-[#F7FAFC] px-4 py-2.5 text-xs font-medium text-slate-600 border border-slate-200/80">
          <strong className="text-[#0F4C5C]">Profil idéal :</strong>{" "}
          {category.usageProfile}
        </p>
      </header>

      <div className="mt-6">
        <AffiliateDisclaimer />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-bold text-[#0F4C5C]">
          Sélection vérifiée ({categoryProducts.length} références)
        </h2>
        <CategoryFilterGrid products={categoryProducts} />
      </section>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#0F4C5C]">
          {category.buyingGuideTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {category.buyingGuideIntro}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {category.buyingCriteria.map((criterion) => (
            <div
              key={criterion.title}
              className="rounded-xl border border-slate-200/80 bg-[#F7FAFC] p-5"
            >
              <h3 className="text-base font-bold text-[#0F4C5C]">
                {criterion.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {criterion.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {relatedGuides.length > 0 && (
        <section className="mt-10 rounded-2xl border border-[#0EA5A4]/30 bg-[#E6F7F7]/50 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#0F4C5C]">
            <BookOpen className="h-5 w-5 text-[#0EA5A4]" aria-hidden="true" />
            <span>Guides comparatifs associés</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.map((guide) => {
              const customAnchor =
                categoryGuideAnchors[category.slug]?.[guide.slug] ??
                guide.title;
              return (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0F4C5C] hover:border-[#0EA5A4] transition-colors"
                >
                  <span>
                    {customAnchor.charAt(0).toUpperCase() +
                      customAnchor.slice(1)}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#0EA5A4]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <FaqSection
        title={`Questions fréquentes — ${category.name}`}
        faqs={category.faqs}
      />
    </div>
  );
}
