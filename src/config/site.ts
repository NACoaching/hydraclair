const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hydraclair.com";
const normalizedDomain = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "HydraClair",
  tagline: "Comparatifs techniques de filtration d'eau domestique",
  domain: normalizedDomain,
  productionDomain: "https://hydraclair.com",
  email: "contact.nacoaching@gmail.com",
  locale: "fr_FR",
  language: "fr",
  publishedYear: 2026,
  lastGlobalUpdate: "2026-12-12",
  amazonTag: "hydraclair-21",
  gscVerificationId: "",
  author: {
    name: "Claire Vasseur",
    initials: "CV",
    role: "Rédactrice technique — Équipement domestique & qualité de l'eau",
    bio: "Spécialisée dans l'analyse des systèmes de filtration domestique, Claire Vasseur compare les fiches techniques, certifications NSF/ANSI, débits réels et coûts de renouvellement des cartouches pour aider locataires et propriétaires à choisir un équipement adapté sans discours alarmiste.",
  },
  affiliateDisclosure:
    "En tant que Partenaire Amazon, HydraClair réalise un bénéfice sur les achats remplissant les conditions requises.",
  budgetDisclaimer: "Budget indicatif — voir le prix exact sur Amazon.fr",
  availabilityNotice:
    "Consulter le prix, la disponibilité et la livraison sur Amazon.fr",
  ogImage: "/images/og-default.jpg",
} as const;
