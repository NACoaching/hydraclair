import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { formatFrenchDate } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageUrl = `${SITE_CONFIG.domain}/politique-confidentialite`;

export const metadata: Metadata = {
  title: "Politique de confidentialité — HydraClair",
  description:
    "Politique de confidentialité d'HydraClair : absence de compte utilisateur, fonctionnement local du calculateur et liens affiliés Amazon.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Politique de confidentialité — HydraClair",
    description: "Confidentialité et gestion des données sur HydraClair.",
    url: pageUrl,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`, width: 1200, height: 630 }],
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Politique de confidentialité" },
        ]}
      />

      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            Mis à jour le {formatFrenchDate(SITE_CONFIG.lastGlobalUpdate)}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#0F4C5C]">
            Politique de confidentialité
          </h1>
        </div>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            1. Données collectées
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            HydraClair est un site statique ne comportant ni création de compte,
            ni formulaire publicitaire, ni revente de données personnelles. Le
            calculateur de filtration s&apos;exécute intégralement dans votre
            navigateur sans transmettre vos réponses à un serveur distant.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            2. Liens sortants vers Amazon.fr
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Lorsque vous cliquez sur un lien affilié vers Amazon.fr, vous
            quittez HydraClair et êtes soumis à la politique de confidentialité
            et aux cookies propres à Amazon.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0F4C5C]">
            3. Exercice de vos droits
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Pour toute question relative à vos données personnelles (par exemple
            suite à un échange par e-mail), vous pouvez écrire à{" "}
            {SITE_CONFIG.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
