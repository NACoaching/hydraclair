import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { formatFrenchDate } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageUrl = `${SITE_CONFIG.domain}/a-propos`;

export const metadata: Metadata = {
  title: "À propos d'HydraClair & méthodologie de comparaison",
  description:
    "La démarche éditoriale d'HydraClair par Claire Vasseur : analyse des fiches techniques, certifications NSF/ANSI et transparence affiliation.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "À propos d'HydraClair & méthodologie",
    description:
      "La démarche éditoriale d'HydraClair : fiches techniques, certifications NSF et transparence.",
    url: pageUrl,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`, width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
          Édition {SITE_CONFIG.publishedYear} · Mis à jour le{" "}
          {formatFrenchDate(SITE_CONFIG.lastGlobalUpdate)}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F4C5C]">
          À propos d&apos;HydraClair
        </h1>

        <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F7FAFC] p-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F4C5C] font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-white">
            {SITE_CONFIG.author.initials}
          </span>
          <div>
            <p className="font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-[#0F4C5C]">
              {SITE_CONFIG.author.name}
            </p>
            <p className="text-xs text-slate-500">{SITE_CONFIG.author.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {SITE_CONFIG.author.bio}
            </p>
          </div>
        </div>

        <h2 className="mt-8 text-xl font-bold text-[#0F4C5C]">
          Notre méthode de sélection
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          HydraClair ne prétend pas disposer d&apos;un laboratoire
          d&apos;analyses chimiques. Nos comparatifs s&apos;appuient sur
          l&apos;étude rigoureuse des caractéristiques publiées par les
          fabricants : certifications NSF/ANSI vérifiables (42, 53, 58, 372),
          débit nominal (GPD), ratio eau pure/rejet, capacité des cartouches en
          litres et contraintes réelles d&apos;installation (locataire sans
          perçage vs propriétaire sous-évier).
        </p>

        <h2 className="mt-8 text-xl font-bold text-[#0F4C5C]">
          Modèle économique et transparence
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {SITE_CONFIG.affiliateDisclosure} Cette rémunération n&apos;entraîne
          aucun surcoût pour le lecteur et n&apos;influence pas la présentation
          des limites techniques de chaque produit.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/calculateur-filtration"
            className="rounded-xl bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A3642]"
          >
            Tester le calculateur de filtration
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#0F4C5C] hover:border-[#0EA5A4]"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  );
}
