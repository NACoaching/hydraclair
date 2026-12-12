import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  UserCheck,
  XCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  formatFrenchDate,
  getCategoryBySlug,
  getProductBySlug,
  getProductsByCategory,
  products,
} from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";
import { AmazonButton } from "@/components/AmazonButton";
import { ProductCard } from "@/components/ProductCard";
import { FaqSection } from "@/components/FaqSection";
import { StickyProductBar } from "@/components/StickyProductBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const url = `${SITE_CONFIG.domain}/${product.slug}`;
  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url,
      type: "article",
      images: [
        {
          url: `${SITE_CONFIG.domain}${product.image}`,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_CONFIG.domain}${product.image}`],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const siblings = getProductsByCategory(product.categorySlug).filter(
    (p) => p.slug !== product.slug
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 md:pb-12">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          ...(category
            ? [{ label: category.name, href: `/categorie/${category.slug}` }]
            : []),
          { label: product.shortName },
        ]}
      />

      <AffiliateDisclaimer />

      <section className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0F4C5C] px-3 py-1 text-xs font-bold text-white">
                {product.roleBadge}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {product.brand} · Mis à jour le{" "}
                {formatFrenchDate(product.updatedAt)}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight text-[#0F4C5C] sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {product.shortSummary}
            </p>

            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#F7FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Tranche budgétaire indicative
                </p>
                <p className="mt-0.5 text-xl font-extrabold text-[#0F4C5C]">
                  {product.budgetRange}
                </p>
                <p className="text-xs text-slate-500">
                  {SITE_CONFIG.budgetDisclaimer}
                </p>
              </div>
              <AmazonButton
                href={product.amazonUrl}
                label="Voir sur Amazon.fr"
                size="lg"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {product.keyMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200/80 bg-[#F7FAFC] p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {metric.label}
              </p>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#0F4C5C]">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            Atouts vérifiés &amp; À choisir si
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {product.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]"
                  aria-hidden="true"
                />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-[#E6F7F7]/60 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
              À choisir si :
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
              {product.chooseIf.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            Limites réelles &amp; À éviter si
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {product.cons.map((con) => (
              <li key={con} className="flex items-start gap-2.5">
                <XCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span>{con}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-amber-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
              À éviter si :
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
              {product.avoidIf.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#0F4C5C]">
          Analyse technique &amp; caractéristiques détaillées
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          {product.technicalAnalysis.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="guide-table-scroll mt-6 rounded-xl border border-slate-200">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <tbody>
              {product.specsTable.map((row, idx) => (
                <tr
                  key={row.label}
                  className={idx % 2 === 0 ? "bg-[#F7FAFC]" : "bg-white"}
                >
                  <th className="w-[40%] border-b border-slate-200 px-4 py-3 font-semibold text-[#0F4C5C]">
                    {row.label}
                  </th>
                  <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-[#E6F7F7]/50 p-6 md:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#0F4C5C]">
            <UserCheck className="h-5 w-5 text-[#0EA5A4]" aria-hidden="true" />
            <span>Pour quel profil ?</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {product.idealProfile}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F4C5C] text-xs font-bold text-white">
              {SITE_CONFIG.author.initials}
            </span>
            <div>
              <h2 className="text-base font-bold text-[#0F4C5C]">
                Synthèse de {SITE_CONFIG.author.name}
              </h2>
              <p className="text-xs text-slate-500">
                Publié le {formatFrenchDate(product.publishedAt)} · Mis à jour
                le {formatFrenchDate(product.updatedAt)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {product.authorSynthesis}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <AmazonButton
              href={product.amazonUrl}
              label="Consulter la fiche sur Amazon.fr"
            />
            <span className="text-xs text-slate-500">
              {SITE_CONFIG.availabilityNotice}
            </span>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-[#0F4C5C]/20 bg-[#0F4C5C] p-6 text-white sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Guide comparatif associé</span>
            </p>
            <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-white">
              {product.relatedGuideTitle}
            </p>
          </div>
          <Link
            href={`/guides/${product.relatedGuideSlug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0EA5A4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B8786] transition-colors"
          >
            <span>Lire le comparatif</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FaqSection
        title={`Questions fréquentes sur le ${product.shortName}`}
        faqs={product.faqs}
      />

      {siblings.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-[#0F4C5C]">
            Autres références du rayon {category?.name}
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siblings.map((sibling) => (
              <ProductCard key={sibling.slug} product={sibling} />
            ))}
          </div>
        </section>
      )}

      <StickyProductBar
        shortName={product.shortName}
        budgetRange={product.budgetRange}
        amazonUrl={product.amazonUrl}
      />
    </div>
  );
}
