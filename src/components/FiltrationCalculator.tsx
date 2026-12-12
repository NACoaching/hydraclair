"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Droplets } from "lucide-react";

type Housing = "locataire" | "proprietaire";
type Priority = "gout-chlore" | "pfas-pesticides" | "calcaire-tds" | "douche";
type Budget = "moins-100" | "100-350" | "plus-350";

interface Recommendation {
  technology: string;
  summary: string;
  productSlug: string;
  productName: string;
  guideSlug: string;
  guideLabel: string;
  categorySlug: string;
  categoryLabel: string;
  threeYearNote: string;
}

function computeRecommendation(
  housing: Housing,
  priority: Priority,
  budget: Budget,
  householdSize: number
): Recommendation {
  if (priority === "douche") {
    return {
      technology: "Filtre de douche en ligne universel",
      summary:
        "Pose directe en 2 minutes entre le mitigeur et le flexible, sans perçage ni plombier, pour réduire le chlore libre et les sédiments de l'eau chaude.",
      productSlug: "philips-awp1775-douche",
      productName: "Philips AWP1775 (pack 3 cartouches)",
      guideSlug: "/guides/meilleur-filtre-douche-anti-calcaire-peau-sensible",
      guideLabel: "meilleurs pommeaux et filtres de douche anti-calcaire",
      categorySlug: "/categorie/filtres-douche",
      categoryLabel: "tous les filtres de douche anti-calcaire",
      threeYearNote:
        "Prévoyez 1 cartouche tous les 4 à 6 mois (les 3 cartouches incluses sur le Philips AWP1775 couvrent déjà 12 à 18 mois).",
    };
  }

  if (
    housing === "proprietaire" &&
    (priority === "calcaire-tds" || budget === "plus-350")
  ) {
    const isLargeFamily = householdSize >= 4;
    return {
      technology: "Osmoseur sous-évier sans réservoir (flux direct)",
      summary: isLargeFamily
        ? "Avec un foyer nombreux et un besoin de réduction du TDS/calcaire, un osmoseur flux direct 800 GPD à ratio 3:1 offre le meilleur confort sans cuve encombrante."
        : "L'osmose inverse sans réservoir 600 GPD certifiée NSF 58 réduit fortement les solides dissous (TDS), le calcaire et les résidus fins sous l'évier.",
      productSlug: isLargeFamily ? "waterdrop-g3p800" : "waterdrop-g3p600",
      productName: isLargeFamily
        ? "Waterdrop G3P800 (800 GPD)"
        : "Waterdrop G3P600 (600 GPD)",
      guideSlug: "/guides/meilleur-osmoseur-sous-evier-sans-reservoir",
      guideLabel: "sélection d'osmoseurs à flux direct sous évier",
      categorySlug: "/categorie/osmoseurs-sous-evier",
      categoryLabel: "tous nos osmoseurs sous-évier vérifiés",
      threeYearNote:
        "Sur 3 ans, comptez 1 remplacement de membrane RO (tous les ~24 mois) + les préfiltres intermédiaires tous les 6 à 12 mois.",
    };
  }

  if (budget === "100-350" && priority !== "gout-chlore") {
    const isLarge = householdSize >= 3;
    return {
      technology: "Filtre à eau par gravité en acier inoxydable",
      summary:
        "Fonctionne sans électricité, sans plomberie et sans rejet d'eau : idéal en location comme en maison si vous avez de la place sur le plan de travail.",
      productSlug: isLarge ? "british-berkefeld-8-5l" : "phoenix-gravity-6l",
      productName: isLarge
        ? "British Berkefeld 8,5 L"
        : "Phoenix Gravity 6 L",
      guideSlug: "/guides/filtre-eau-gravite-alternatives-berkey",
      guideLabel: "systèmes à gravité en inox alternatifs à Berkey",
      categorySlug: "/categorie/filtres-gravite",
      categoryLabel: "tous les filtres à eau par gravité",
      threeYearNote:
        "Les deux cartouches incluses tiennent plusieurs mois à un an selon votre volume ; la cuve en inox est un investissement durable.",
    };
  }

  if (priority === "pfas-pesticides") {
    return {
      technology: "Filtre sur robinet sans perçage",
      summary:
        "Montage réversible en 5 minutes à la place du mousseur standard, avec sélecteur eau filtrée/douchette et cartouches longue capacité.",
      productSlug: "brita-on-tap-v",
      productName: "BRITA ON TAP V",
      guideSlug: "/guides/filtre-eau-robinet-anti-pfas-pesticides",
      guideLabel: "comparatif des filtres de robinet anti-PFAS",
      categorySlug: "/categorie/filtres-robinet",
      categoryLabel: "tous les filtres à eau sur robinet",
      threeYearNote:
        "Prévoyez 3 à 4 cartouches par an pour un foyer de 2 à 3 personnes, soit un coût au litre bien plus bas qu'une carafe classique.",
    };
  }

  if (budget === "moins-100" && householdSize <= 2) {
    return {
      technology: "Carafe filtrante en verre ou grande capacité sans BPA",
      summary:
        "Zéro montage, zéro contrainte de robinet : idéal pour 1 à 2 personnes voulant retirer le goût de chlore au quotidien.",
      productSlug: "brita-carafe-verre-2-5l",
      productName: "BRITA Carafe en Verre 2,5 L (3 cartouches)",
      guideSlug: "/guides/meilleure-carafe-filtrante-verre-sans-bpa",
      guideLabel: "carafes filtrantes en verre sans plastique BPA",
      categorySlug: "/categorie/carafes-filtrantes",
      categoryLabel: "toutes les carafes filtrantes comparées",
      threeYearNote:
        "Comptez 1 cartouche par mois sur une carafe MAXTRA (ou tous les 3 mois sur une Waterdrop Chubby longue durée).",
    };
  }

  return {
    technology: "Filtre sur robinet haute capacité (1 200 L)",
    summary:
      "Solution sans perçage certifiée NSF 42 et 372 pour filtrer l'eau froide au robinet à petit budget.",
    productSlug: "waterdrop-fc-01",
    productName: "Waterdrop FC-01 (1 200 L)",
    guideSlug: "/guides/meilleur-filtre-eau-moins-de-100-euros",
    guideLabel: "solutions de filtration efficaces à moins de 100 euros",
    categorySlug: "/categorie/filtres-robinet",
    categoryLabel: "tous les filtres à eau sur robinet",
    threeYearNote:
      "Une cartouche de 1 200 L couvre 3 à 4 mois d'usage quotidien pour un foyer de 2 à 3 personnes.",
  };
}

export function FiltrationCalculator() {
  const [housing, setHousing] = useState<Housing>("locataire");
  const [priority, setPriority] = useState<Priority>("pfas-pesticides");
  const [budget, setBudget] = useState<Budget>("moins-100");
  const [householdSize, setHouseholdSize] = useState<number>(2);

  const safeSize = Math.min(8, Math.max(1, Number.isFinite(householdSize) ? householdSize : 2));
  const rec = computeRecommendation(housing, priority, budget, safeSize);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
            Étape 1 — Votre logement
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            {[
              { id: "locataire", label: "Locataire (sans perçage)" },
              { id: "proprietaire", label: "Propriétaire (sous-évier OK)" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHousing(item.id as Housing)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  housing === item.id
                    ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                    : "border-slate-200 bg-[#F7FAFC] text-slate-700 hover:border-[#0EA5A4]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
            Étape 2 — Priorité principale
          </p>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {[
              { id: "pfas-pesticides", label: "PFAS, pesticides & résidus" },
              { id: "calcaire-tds", label: "Calcaire dissous & TDS élevé" },
              { id: "gout-chlore", label: "Goût de chlore / boisson" },
              { id: "douche", label: "Eau de douche (peau / cheveux)" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPriority(item.id as Priority)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  priority === item.id
                    ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                    : "border-slate-200 bg-[#F7FAFC] text-slate-700 hover:border-[#0EA5A4]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5A4]">
            Étape 3 — Budget d&apos;équipement envisagé
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5">
            {[
              { id: "moins-100", label: "< 100 €" },
              { id: "100-350", label: "100 – 350 €" },
              { id: "plus-350", label: "> 350 €" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setBudget(item.id as Budget)}
                className={`rounded-xl border px-3 py-2.5 text-center text-sm font-semibold transition-colors ${
                  budget === item.id
                    ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                    : "border-slate-200 bg-[#F7FAFC] text-slate-700 hover:border-[#0EA5A4]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="household-size"
            className="block text-xs font-bold uppercase tracking-wider text-[#0EA5A4]"
          >
            Étape 4 — Taille du foyer : {safeSize}{" "}
            {safeSize > 1 ? "personnes" : "personne"}
          </label>
          <input
            id="household-size"
            type="range"
            min={1}
            max={6}
            value={safeSize}
            onChange={(e) => setHouseholdSize(Number(e.target.value))}
            className="mt-3 w-full accent-[#0EA5A4]"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>1 pers.</span>
            <span>3 pers.</span>
            <span>6+ pers.</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0EA5A4] bg-white p-6 shadow-md lg:col-span-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F7F7] px-3 py-1 text-xs font-bold text-[#0F4C5C]">
            <Droplets className="h-4 w-4 text-[#0EA5A4]" aria-hidden="true" />
            <span>Recommandation instantanée</span>
          </div>
          <p className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#0F4C5C]">
            {rec.technology}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            {rec.summary}
          </p>

          <div className="mt-5 rounded-xl bg-[#F7FAFC] p-4 border border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Modèle repère adapté
            </p>
            <p className="mt-1 text-base font-bold text-[#0F4C5C]">
              {rec.productName}
            </p>
            <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]"
                aria-hidden="true"
              />
              <span>{rec.threeYearNote}</span>
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <Link
            href={`/${rec.productSlug}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C5C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A3642] transition-colors"
          >
            <span>Voir la fiche technique du {rec.productName}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={rec.guideSlug}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0EA5A4] bg-[#E6F7F7]/50 px-4 py-2.5 text-xs font-semibold text-[#0F4C5C] hover:bg-[#E6F7F7] transition-colors"
          >
            <span>Lire le guide : {rec.guideLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
