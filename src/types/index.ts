export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductKeyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  categorySlug: string;
  roleBadge: string;
  budgetRange: string;
  budgetTier: "petit" | "moyen" | "eleve";
  installationType: "sans-percage" | "sous-evier" | "douche" | "cartouche";
  amazonUrl: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  shortSummary: string;
  keyStrengths: [string, string];
  cardSpecs: [string, string];
  keyMetrics: [ProductKeyMetric, ProductKeyMetric, ProductKeyMetric, ProductKeyMetric];
  pros: string[];
  cons: string[];
  chooseIf: string[];
  avoidIf: string[];
  technicalAnalysis: string[];
  specsTable: ProductSpec[];
  idealProfile: string;
  authorSynthesis: string;
  relatedGuideSlug: string;
  relatedGuideTitle: string;
  faqs: FAQItem[];
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  heroIntro: string;
  usageProfile: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  updatedAt: string;
  filterKeyLabel: string;
  buyingGuideTitle: string;
  buyingGuideIntro: string;
  buyingCriteria: {
    title: string;
    description: string;
  }[];
  relatedGuideSlugs: string[];
  faqs: FAQItem[];
}

export interface GuideDecisionRow {
  productSlug: string;
  modelName: string;
  role: string;
  idealProfile: string;
  budgetRange: string;
  keyTechAsset: string;
}

export interface Guide {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  directAnswer: string;
  quickSummaryRoles: {
    role: string;
    productSlug: string;
    productName: string;
    reason: string;
  }[];
  decisionTree: string[];
  comparisonRows: GuideDecisionRow[];
  featuredProductSlugs: string[];
  methodologyNote: string;
  contentHtml: string;
  faqs: FAQItem[];
}
