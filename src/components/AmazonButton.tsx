import { ExternalLink } from "lucide-react";

interface AmazonButtonProps {
  href: string;
  label?: string;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
}

export function AmazonButton({
  href,
  label = "Voir sur Amazon.fr",
  fullWidth = false,
  size = "md",
}: AmazonButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "px-3.5 py-2 text-xs"
      : size === "lg"
        ? "px-6 py-3.5 text-base"
        : "px-4 py-2.5 text-sm";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#0EA5A4] font-semibold text-white shadow-sm hover:bg-[#0B8786] transition-colors ${sizeClasses} ${fullWidth ? "w-full" : ""}`}
    >
      <span>{label}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
