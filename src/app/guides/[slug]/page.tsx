import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  formatFrenchDate,
  getCategoryBySlug,
  getGuideBySlug,
  getProductsBySlugs,
  guides,
} from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { ProductCard } from "@/components/ProductCard";
import { FaqSection } from "@/components/FaqSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const url = `${SITE_CONFIG.domain}/guides/${guide.slug}`;
  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url,
      type: "article",
      images: [
        {
          url: `${SITE_CONFIG.domain}${guide.image}`,
          alt: guide.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_CONFIG.domain}${guide.image}`],
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const category = getCategoryBySlug(guide.categorySlug);
  const featuredProducts = getProductsBySlugs(guide.featuredProductSlugs);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    image: `${SITE_CONFIG.domain}${guide.image}`,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "fr-FR",
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
      },
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/guides/${guide.slug}`,
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          ...(category
            ? [{ label: category.name, href: `/categorie/${category.slug}` }]
            : []),
          { label: guide.title },
        ]}
      />

      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
          {category && (
            <Link
              href={`/categorie/${category.slug}`}
              className="rounded-full bg-[#E6F7F7] px-3 py-1 font-bold text-[#0F4C5C] hover:bg-[#0EA5A4] hover:text-white transition-colors"
            >
              {category.name}
            </Link>
          )}
          <span>Publié le {formatFrenchDate(guide.publishedAt)}</span>
          <span>·</span>
          <span>Mis à jour le {formatFrenchDate(guide.updatedAt)}</span>
          <span>·</span>
          <span>Lecture : {guide.readingTime}</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight text-[#0F4C5C] sm:text-4xl">
          {guide.title}
        </h1>

        <div className="mt-5 rounded-2xl border-l-4 border-[#0EA5A4] bg-[#F7FAFC] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
            Réponse directe
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            {guide.directAnswer}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F4C5C] text-xs font-bold text-white">
            {SITE_CONFIG.author.initials}
          </span>
          <div className="text-xs">
            <p className="font-bold text-[#0F4C5C]">{SITE_CONFIG.author.name}</p>
            <p className="text-slate-500">{SITE_CONFIG.author.role}</p>
          </div>
        </div>
      </header>

      <div className="mt-6">
        <AffiliateDisclaimer />
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#0F4C5C]">
          L&apos;Essentiel en 30 secondes
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {guide.quickSummaryRoles.map((item) => (
            <div
              key={item.productSlug}
              className="rounded-xl border border-slate-200 bg-[#F7FAFC] p-4"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0EA5A4]">
                {item.role}
              </p>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#0F4C5C]">
                <Link href={`/${item.productSlug}`} className="hover:underline">
                  {item.productName}
                </Link>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.reason}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-[#E6F7F7]/60 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
            Arbre de décision rapide
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {guide.decisionTree.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]"
                  aria-hidden="true"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="guide-table-scroll mt-6 rounded-xl border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F4C5C] text-white">
                <th className="px-4 py-3 font-semibold">Modèle recommandé</th>
                <th className="px-4 py-3 font-semibold">Rôle / Profil idéal</th>
                <th className="px-4 py-3 font-semibold">Budget indicatif</th>
                <th className="px-4 py-3 font-semibold">Atout technique clé</th>
              </tr>
            </thead>
            <tbody>
              {guide.comparisonRows.map((row, idx) => (
                <tr
                  key={row.productSlug}
                  className={idx % 2 === 0 ? "bg-white" : "bg-[#F7FAFC]"}
                >
                  <td className="border-b border-slate-200 px-4 py-3 font-bold text-[#0F4C5C]">
                    <Link href={`/${row.productSlug}`} className="hover:underline">
                      {row.modelName}
                    </Link>
                  </td>
                  <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                    <span className="font-semibold">{row.role}</span> —{" "}
                    {row.idealProfile}
                  </td>
                  <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                    {row.budgetRange}
                  </td>
                  <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                    {row.keyTechAsset}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-[#0F4C5C]">
            Les modèles retenus dans ce comparatif
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div
          className="guide-prose"
          dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
        />
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-[#F7FAFC] p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0F4C5C]">
          <ShieldCheck className="h-5 w-5 text-[#0EA5A4]" aria-hidden="true" />
          <span>Comment nous avons comparé</span>
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {guide.methodologyNote} Dernière vérification éditoriale le{" "}
          {formatFrenchDate(guide.updatedAt)}.
        </p>
      </section>

      <FaqSection title="Questions fréquentes sur ce comparatif" faqs={guide.faqs} />

      <div className="mt-10 flex justify-center">
        <Link
          href="/calculateur-filtration"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F4C5C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A3642] transition-colors"
        >
          <span>Besoin d&apos;aide ? Essayer le calculateur de filtration</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
