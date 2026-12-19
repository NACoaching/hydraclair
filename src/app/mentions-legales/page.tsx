import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { formatFrenchDate } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageUrl = `${SITE_CONFIG.domain}/mentions-legales`;

export const metadata: Metadata = {
  title: "Mentions légales — HydraClair",
  description:
    "Mentions légales du site HydraClair : édition, hébergement Cloudflare Pages, RGPD, propriété intellectuelle et mention Partenaire Amazon.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Mentions légales — HydraClair",
    description: "Mentions légales et transparence affiliation d'HydraClair.",
    url: pageUrl,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`, width: 1200, height: 630 }],
  },
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />

      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            Mis à jour le {formatFrenchDate(SITE_CONFIG.lastGlobalUpdate)}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#0F4C5C]">
            Mentions légales
          </h1>
        </div>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">1. Éditeur du site</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Le site <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.productionDomain})
            est un média éditorial indépendant consacré aux systèmes de
            filtration d&apos;eau domestique, édité par{" "}
            <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Directeur de publication : Nolwen Albanesi<br />
            SIRET : 991 351 032 00024 (SIREN : 991 351 032)<br />
            Domiciliation : 63500 Orbeil, France<br />
            Contact :{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#0F4C5C] hover:underline">
              {SITE_CONFIG.email}
            </a>{" "}
            — ou via la{" "}
            <Link href="/contact" className="font-semibold text-[#0F4C5C] hover:underline">
              page Contact
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">2. Hébergement</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Le site est hébergé sur l&apos;infrastructure Cloudflare Pages
            (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107,
            États-Unis).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            3. Programme Partenaires Amazon
          </h2>
          <p className="mt-2 rounded-xl border border-slate-200 bg-[#F7FAFC] p-4 text-sm font-medium text-slate-800">
            {SITE_CONFIG.affiliateDisclosure}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Les tranches budgétaires mentionnées sur le site sont purement
            indicatives et susceptibles d&apos;évoluer à tout moment sur la
            plateforme marchande. {SITE_CONFIG.availabilityNotice}.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            4. Responsabilité éditoriale
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Les contenus publiés sur HydraClair ont une vocation strictement
            informative et technique. Ils ne constituent ni un conseil médical
            ni un diagnostic de potabilité de votre réseau d&apos;eau.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            5. Données personnelles &amp; RGPD
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            HydraClair ne collecte aucune donnée personnelle nominative via des
            comptes utilisateurs et n&apos;utilise aucun cookie publicitaire.
            Pour plus de détails ou exercer vos droits RGPD, consultez notre
            politique de confidentialité ou écrivez à {SITE_CONFIG.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
