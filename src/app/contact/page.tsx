import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageUrl = `${SITE_CONFIG.domain}/contact`;

export const metadata: Metadata = {
  title: "Contact — HydraClair",
  description:
    "Contactez la rédaction d'HydraClair pour signaler une évolution technique sur une fiche produit ou poser une question sur nos comparatifs.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Contact — HydraClair",
    description: "Contactez la rédaction d'HydraClair par e-mail.",
    url: pageUrl,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`, width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold text-[#0F4C5C]">
          Contacter HydraClair
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          Vous avez repéré une nouvelle référence de cartouche, une modification
          de spécification constructeur ou une question sur l&apos;un de nos
          guides ? Vous pouvez nous écrire directement par e-mail :
        </p>

        <div className="mt-6 rounded-2xl border border-[#0EA5A4]/30 bg-[#E6F7F7]/50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Adresse de la rédaction
          </p>
          <p className="mt-1 text-lg font-bold text-[#0F4C5C]">
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          HydraClair est un média d&apos;information et de comparaison
          indépendant : nous ne gérons pas le service après-vente des commandes
          passées sur Amazon.fr. Pour toute question liée à une commande ou à
          une garantie produit, contactez directement le vendeur ou le support
          client Amazon.
        </p>
      </div>
    </div>
  );
}
