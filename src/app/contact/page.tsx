import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageUrl = `${SITE_CONFIG.domain}/contact`;

export const metadata: Metadata = {
  title: "Contact — HydraClair",
  description:
    "Écrivez à Nolwen Albanesi (éditeur d'HydraClair) pour signaler une évolution de cartouche filtrante, une certification NSF ou une remarque sur nos guides eau.",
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

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold text-[#0F4C5C]">
            Écrire à la rédaction d&apos;HydraClair
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Une cartouche de rechange qui a changé de format, une nouvelle certification NSF/ANSI à
            vérifier ou une question sur le coût annuel réel d&apos;un osmoseur ou d&apos;un filtre
            sur robinet ? Envoyez-nous un e-mail : chaque signalement lecteur nous aide à garder nos
            tableaux à jour.
          </p>
        </div>

        <div className="rounded-2xl border border-[#0EA5A4]/30 bg-[#E6F7F7]/50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Boîte dédiée aux lecteurs
          </p>
          <p className="mt-1 text-lg font-bold text-[#0F4C5C]">
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-relaxed text-slate-700 space-y-2">
          <h2 className="text-base font-bold text-[#0F4C5C]">
            Qui publie HydraClair ?
          </h2>
          <p>
            Le site est édité en indépendant par{" "}
            <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié à 63500
            Orbeil (France), sous le numéro SIRET <strong>991 351 032 00024</strong> (SIREN : 991
            351 032).
          </p>
          <p className="text-xs text-slate-500">
            Précision importante : HydraClair ne vend aucun système de filtration et ne réalise pas
            d&apos;analyses de potabilité en laboratoire. Pour un raccord défectueux ou une commande
            Amazon.fr, passez directement par le fabricant ou le support Amazon. Les détails
            juridiques figurent sur nos{" "}
            <Link href="/mentions-legales" className="font-semibold text-[#0F4C5C] hover:underline">
              mentions légales
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
