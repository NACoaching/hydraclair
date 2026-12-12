import type { FAQItem } from "@/types";

interface FaqSectionProps {
  title: string;
  faqs: FAQItem[];
}

export function FaqSection({ title, faqs }: FaqSectionProps) {
  if (!faqs.length) return null;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className="text-xl font-bold text-[#0F4C5C] sm:text-2xl">{title}</h2>
      <div className="mt-5 divide-y divide-slate-200">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-4" open>
            <summary className="cursor-pointer list-none font-[family-name:var(--font-plus-jakarta)] text-base font-semibold text-[#0F4C5C] flex items-center justify-between gap-4">
              <span>{faq.question}</span>
              <span className="text-[#0EA5A4] text-lg font-bold group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
