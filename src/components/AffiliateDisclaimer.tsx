import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AffiliateDisclaimer() {
  return (
    <div className="rounded-xl border border-[#0EA5A4]/25 bg-[#E6F7F7]/60 px-4 py-3 text-xs leading-relaxed text-slate-700">
      <div className="flex items-start gap-2.5">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C5C]"
          aria-hidden="true"
        />
        <p>
          {SITE_CONFIG.affiliateDisclosure} Les tranches budgétaires indiquées
          sont fournies à titre indicatif : {SITE_CONFIG.availabilityNotice}.
        </p>
      </div>
    </div>
  );
}
