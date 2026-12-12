import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  const quickLinks = [
    { href: "/", label: "Retour à l'accueil HydraClair" },
    {
      href: "/calculateur-filtration",
      label: "Calculateur de système de filtration d'eau",
    },
    {
      href: "/guides/meilleur-osmoseur-sous-evier-sans-reservoir",
      label: "Comparatif des osmoseurs sous-évier sans réservoir",
    },
    {
      href: "/guides/filtre-eau-robinet-anti-pfas-pesticides",
      label: "Filtres sur robinet anti-PFAS et pesticides",
    },
    {
      href: "/guides/filtre-eau-gravite-alternatives-berkey",
      label: "Alternatives aux filtres à gravité Berkey",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-[#0EA5A4]">
        Erreur 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#0F4C5C] sm:text-4xl">
        Page introuvable
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
        La page demandée n&apos;existe plus ou a été déplacée. Voici les accès
        directs vers nos guides et outils principaux :
      </p>

      <div className="mt-8 grid gap-3 text-left">
        {quickLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-[#0F4C5C] hover:border-[#0EA5A4] transition-colors"
          >
            <span>{item.label}</span>
            <ArrowRight className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
