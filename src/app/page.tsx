import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Droplets, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { categories, guides, products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";

export const metadata: Metadata = {
  title: "Filtration d'eau domestique : comparatifs 2026 | HydraClair",
  description:
    "Comparez osmoseurs sous-évier, filtres sur robinet, filtres à gravité, carafes et filtres de douche. Certifications NSF, coût sur 3 ans et calculateur gratuit.",
  openGraph: {
    title: "Filtration d'eau domestique : comparatifs 2026 | HydraClair",
    description:
      "Osmoseurs sans réservoir, filtres robinet anti-PFAS, fontaines inox et carafes : guides factuels sans marketing.",
    url: `${SITE_CONFIG.domain}/`,
    type: "website",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: "HydraClair — Comparatifs de filtration d'eau domestique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function HomePage() {
  const featuredProducts = [
    products.find((p) => p.slug === "waterdrop-g3p600"),
    products.find((p) => p.slug === "brita-on-tap-v"),
    products.find((p) => p.slug === "british-berkefeld-8-5l"),
    products.find((p) => p.slug === "philips-awp1775-douche"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const priorityGuideLinks = [
    {
      href: "/guides/meilleur-osmoseur-sous-evier-sans-reservoir",
      anchor: "comparatif des osmoseurs sous-évier sans réservoir",
      badge: "Osmoseurs",
    },
    {
      href: "/guides/filtre-eau-robinet-anti-pfas-pesticides",
      anchor: "filtres sur robinet contre les PFAS et pesticides",
      badge: "Locataires",
    },
    {
      href: "/guides/filtre-eau-gravite-alternatives-berkey",
      anchor: "alternatives fiables aux filtres à gravité Berkey",
      badge: "Autonomie",
    },
    {
      href: "/guides/meilleur-filtre-douche-anti-calcaire-peau-sensible",
      anchor: "filtres de douche anti-calcaire pour peau sensible",
      badge: "Douche",
    },
    {
      href: "/guides/meilleur-filtre-eau-locataire-sans-percage",
      anchor: "solutions de filtration d'eau sans perçage en appartement",
      badge: "Sans travaux",
    },
  ];

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    inLanguage: "fr-FR",
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/images/og-default.jpg`,
    email: SITE_CONFIG.email,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <link rel="canonical" href={`${SITE_CONFIG.domain}/`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#E6F7F7] px-3.5 py-1 text-xs font-bold text-[#0F4C5C]">
              <Droplets className="h-3.5 w-3.5 text-[#0EA5A4]" aria-hidden="true" />
              <span>Comparatifs techniques &amp; coût réel sur 3 ans</span>
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F4C5C] sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              Choisir un filtre à eau domestique sur des critères vérifiables
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              HydraClair compare les osmoseurs sous-évier, filtres sur robinet,
              fontaines à gravité, carafes et filtres de douche selon leurs
              certifications NSF/ANSI, leur compatibilité locataire ou
              propriétaire et le budget réel des cartouches.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/calculateur-filtration"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F4C5C] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0A3642] transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
                <span>Outil gratuit pour choisir son système de filtration</span>
              </Link>
              <Link
                href="/guides/meilleur-osmoseur-sous-evier-sans-reservoir"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F7FAFC] px-5 py-3 text-sm font-semibold text-[#0F4C5C] hover:border-[#0EA5A4] transition-colors"
              >
                <span>Voir le comparatif osmoseurs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
              <img
                src="/images/hero-eau.webp"
                alt="Eau claire versée dans un verre minimaliste sur un plan de travail minéral"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6">
        <AffiliateDisclaimer />
      </div>

      <section className="mt-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F4C5C]">
              Nos 5 rayons de filtration domestique
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chaque rayon filtre par budget et type de pose, avec un guide
              technique dédié.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorie/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0EA5A4] hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#0F4C5C]">
                    Rayon {cat.name.toLowerCase()}
                  </p>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {cat.usageProfile}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5A4]">
                  Explorer
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-[#0F4C5C]">
          Guides comparatifs prioritaires
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Réponses directes, arbres de décision par logement et tableaux
          comparatifs vérifiés.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {priorityGuideLinks.map((item) => {
            const g = guides.find((x) => `/guides/${x.slug}` === item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-[#0EA5A4]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-[11px] font-bold text-[#0F4C5C]">
                    {item.badge}
                  </span>
                  <p className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-[#0F4C5C]">
                    {item.anchor.charAt(0).toUpperCase() + item.anchor.slice(1)}
                  </p>
                  {g && (
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                      {g.directAnswer}
                    </p>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5A4]">
                  Lire le guide ({g?.readingTime ?? "5 min"})
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-[#0F4C5C]">
          Modèles repères par profil d&apos;usage
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Une sélection transversale de quatre équipements aux usages distincts.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F4C5C] font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-white">
                {SITE_CONFIG.author.initials}
              </span>
              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-[#0F4C5C]">
                  {SITE_CONFIG.author.name}
                </p>
                <p className="text-xs text-slate-500">
                  {SITE_CONFIG.author.role}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {SITE_CONFIG.author.bio}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#0F4C5C]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
                Zéro promesse médicale
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
                Spécifications et normes vérifiées
              </span>
            </div>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors"
            >
              <span>Notre méthodologie</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
