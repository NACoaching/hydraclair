"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface CategoryFilterGridProps {
  products: Product[];
}

export function CategoryFilterGrid({ products }: CategoryFilterGridProps) {
  const [budgetFilter, setBudgetFilter] = useState<string>("all");
  const [installFilter, setInstallFilter] = useState<string>("all");

  const filtered = products.filter((p) => {
    const matchBudget = budgetFilter === "all" || p.budgetTier === budgetFilter;
    const matchInstall =
      installFilter === "all" || p.installationType === installFilter;
    return matchBudget && matchInstall;
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Budget :
          </span>
          {[
            { id: "all", label: "Tous" },
            { id: "petit", label: "Petit (< 45 €)" },
            { id: "moyen", label: "Intermédiaire" },
            { id: "eleve", label: "Haut de gamme" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBudgetFilter(opt.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                budgetFilter === opt.id
                  ? "bg-[#0F4C5C] text-white"
                  : "bg-[#F7FAFC] text-slate-700 hover:bg-[#E6F7F7]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Pose :
          </span>
          {[
            { id: "all", label: "Toutes" },
            { id: "sans-percage", label: "Sans perçage" },
            { id: "sous-evier", label: "Sous-évier" },
            { id: "douche", label: "Douche" },
            { id: "cartouche", label: "Cartouche" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setInstallFilter(opt.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                installFilter === opt.id
                  ? "bg-[#0EA5A4] text-white"
                  : "bg-[#F7FAFC] text-slate-700 hover:bg-[#E6F7F7]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">
            Aucun équipement de ce rayon ne correspond à cette combinaison de
            filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setBudgetFilter("all");
              setInstallFilter("all");
            }}
            className="mt-3 rounded-lg bg-[#0F4C5C] px-4 py-2 text-xs font-semibold text-white"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
