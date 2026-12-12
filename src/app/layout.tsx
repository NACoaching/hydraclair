import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: `${SITE_CONFIG.name} — Filtration d'eau domestique : comparatifs 2026`,
  description:
    "Comparatifs techniques indépendants d'osmoseurs sous-évier, filtres sur robinet, filtres à gravité, carafes et filtres de douche. Certifications NSF.",
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Comparatifs de filtration d'eau domestique`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${sourceSans.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased bg-[#F7FAFC] text-[#1E293B]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Affiliate Pulse Tracker avec exclusion propriétaire */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                  if (window.location.search) {
                    var p = new URLSearchParams(window.location.search);
                    if (p.get('admin') === 'true' || p.get('ignore') === '1' || p.get('ignore_tracker') === 'true') {
                      localStorage.setItem('outcliq_ignore', 'true');
                    } else if (p.get('admin') === 'false' || p.get('ignore') === '0') {
                      localStorage.removeItem('outcliq_ignore');
                    }
                  }
                  if (isLocal || localStorage.getItem('outcliq_ignore') === 'true' || localStorage.getItem('ignore_tracker') === 'true' || localStorage.getItem('admin') === 'true') {
                    return;
                  }
                  var s = document.createElement('script');
                  s.defer = true;
                  s.src = "${process.env.NEXT_PUBLIC_TRACKER_URL || "https://affiliate-tracker-nacoachings-projects.vercel.app"}/tracker.js";
                  s.setAttribute('data-site', 'hydraclair.com');
                  document.head.appendChild(s);
                } catch (e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
