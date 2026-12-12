import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FiltrationCalculator } from "@/components/FiltrationCalculator";
import { AffiliateDisclaimer } from "@/components/AffiliateDisclaimer";

const pageUrl = `${SITE_CONFIG.domain}/calculateur-filtration`;

export const metadata: Metadata = {
  title: "Calculateur de filtre à eau maison : trouvez le bon système",
  description:
    "Outil gratuit 100 % navigateur pour identifier le système de filtration adapté à votre logement (locataire/propriétaire), votre eau et votre budget sur 3 ans.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Calculateur de système de filtration d'eau | HydraClair",
    description:
      "Sélecteur gratuit sans inscription : logement, calcaire, PFAS, budget et estimation du rythme des cartouches.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: "Calculateur de système de filtration d'eau HydraClair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
};

export default function CalculatorPage() {
  const moneyPageLinks = [
    {
      href: "/guides/meilleur-osmoseur-sous-evier-sans-reservoir",
      anchor: "sélection d'osmoseurs à flux direct sous évier",
      desc: "Idéal propriétaires et eau très calcaire (600 à 800 GPD).",
    },
    {
      href: "/guides/filtre-eau-robinet-anti-pfas-pesticides",
      anchor: "comparatif des filtres de robinet anti-PFAS",
      desc: "Pose en 5 minutes sans perçage pour robinets standards.",
    },
    {
      href: "/guides/filtre-eau-gravite-alternatives-berkey",
      anchor: "systèmes à gravité en inox alternatifs à Berkey",
      desc: "Zéro électricité, zéro branchement, cuves 6 L et 8,5 L.",
    },
    {
      href: "/guides/meilleure-carafe-filtrante-verre-sans-bpa",
      anchor: "carafes filtrantes en verre sans plastique BPA",
      desc: "Zéro montage, pichet verre ou filtre longue durée 3 mois.",
    },
    {
      href: "/guides/meilleur-filtre-douche-anti-calcaire-peau-sensible",
      anchor: "meilleurs pommeaux et filtres de douche anti-calcaire",
      desc: "Raccord universel 1/2 pouce pour eau chaude chlorée.",
    },
    {
      href: "/guides/meilleur-filtre-eau-locataire-sans-percage",
      anchor: "filtres à eau réversibles pour locataires",
      desc: "Toutes les options démontables sans outil en fin de bail.",
    },
    {
      href: "/guides/meilleur-filtre-eau-moins-de-100-euros",
      anchor: "solutions de filtration efficaces à moins de 100 euros",
      desc: "Le meilleur coût par litre pour les budgets maîtrisés.",
    },
  ];

  const categoryLinks = [
    {
      href: "/categorie/osmoseurs-sous-evier",
      anchor: "tous nos osmoseurs sous-évier vérifiés",
    },
    {
      href: "/categorie/filtres-robinet",
      anchor: "tous les filtres à eau sur robinet",
    },
    {
      href: "/categorie/filtres-gravite",
      anchor: "tous les filtres à eau par gravité",
    },
    {
      href: "/categorie/carafes-filtrantes",
      anchor: "toutes les carafes filtrantes comparées",
    },
    {
      href: "/categorie/filtres-douche",
      anchor: "tous les filtres de douche anti-calcaire",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Calculateur de filtration" },
        ]}
      />

      <header className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
          Outil gratuit · 100 % dans votre navigateur · Sans inscription
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F4C5C] sm:text-4xl">
          Calculateur de système de filtration d&apos;eau
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          Cet outil détermine en quatre réglages la technologie de filtration la
          plus cohérente avec votre logement (locataire sans perçage ou
          propriétaire), votre priorité (goût de chlore, PFAS/pesticides,
          calcaire dissous ou confort de douche) et la taille de votre foyer, en
          intégrant le rythme de remplacement des cartouches sur 3 ans.
        </p>
      </header>

      <FiltrationCalculator />

      <div className="mt-8">
        <AffiliateDisclaimer />
      </div>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#0F4C5C]">
          Comment fonctionne ce calculateur ?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Le calcul s&apos;exécute intégralement côté navigateur sans envoyer
          aucune donnée personnelle. Il croise quatre contraintes concrètes
          souvent ignorées par les comparatifs classiques : l&apos;autorisation
          de percer ou non sous l&apos;évier, la compatibilité avec le calcaire
          dissous (que seul l&apos;osmose inverse réduit fortement), la taille
          du foyer et la fréquence réelle de renouvellement des cartouches.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#0F4C5C]">
          Aller plus loin avec nos comparatifs détaillés
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {moneyPageLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-[#F7FAFC] p-4 hover:border-[#0EA5A4] transition-colors"
            >
              <div>
                <p className="font-bold text-[#0F4C5C]">
                  {item.anchor.charAt(0).toUpperCase() + item.anchor.slice(1)}
                </p>
                <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
              </div>
              <ArrowRight
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Accès direct par rayon
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {categoryLinks.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="rounded-full border border-slate-200 bg-[#F7FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0F4C5C] hover:border-[#0EA5A4] hover:bg-[#E6F7F7]"
              >
                {cat.anchor.charAt(0).toUpperCase() + cat.anchor.slice(1)}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
