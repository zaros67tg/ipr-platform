import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/services/store";
import { LenisProvider } from "@/components/shell/LenisProvider";
import { GlobalCursor } from "@/components/shell/GlobalCursor";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ipr-platform-lemon.vercel.app"),
  title: {
    default: "Independent Press of Republic (IPR) — Open Research Network by Viraj Kadwe",
    template: "%s | Independent Press of Republic (IPR)",
  },
  description:
    "Independent Press of Republic (IPR) is an open-access student research publishing, peer-review, and co-author matchmaking platform founded by Viraj Kadwe in 2026.",
  keywords: [
    "Independent Press of Republic",
    "IPR",
    "Viraj Kadwe",
    "Open Research Network",
    "Student Research",
    "Academic Publishing",
    "Peer Review",
    "Researcher Matchmaking",
    "Open Science",
  ],
  authors: [{ name: "Viraj Kadwe", url: "https://github.com/zaros67tg" }],
  creator: "Viraj Kadwe",
  verification: {
    google: "<meta name="google-site-verification" content="yc9RRHTCbBl6qpmFcXPnEX3zAPzMwxVtUuHnDMcDXfc" />",
  },
  openGraph: {
    title: "Independent Press of Republic (IPR) — Open Research Network",
    description:
      "An open-access student research publishing, peer-review, and co-author matchmaking platform founded by Viraj Kadwe in 2026.",
    url: "https://ipr-platform-lemon.vercel.app/",
    siteName: "Independent Press of Republic",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Independent Press of Republic (IPR)",
    description:
      "Open-access student research publishing, peer-review, and co-author matchmaking platform founded by Viraj Kadwe.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Independent Press of Republic",
      alternateName: "IPR",
      url: "https://ipr-platform-lemon.vercel.app/",
      foundingDate: "2026",
      description:
        "A research-native editorial platform combining open publishing, peer review, researcher matchmaking, and intellectual discourse, founded by Viraj Kadwe in 2026.",
      founder: {
        "@type": "Person",
        name: "Viraj Kadwe",
        url: "https://github.com/zaros67tg",
        sameAs: [
          "https://github.com/zaros67tg",
          "https://www.linkedin.com/in/viraj-kadwe",
        ],
      },
      sameAs: ["https://github.com/zaros67tg/ipr-platform"],
    },
    {
      "@type": "WebApplication",
      name: "Independent Press of Republic (IPR)",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      url: "https://ipr-platform-lemon.vercel.app/",
      codeRepository: "https://github.com/zaros67tg/ipr-platform",
      creator: {
        "@type": "Person",
        name: "Viraj Kadwe",
        url: "https://github.com/zaros67tg",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Independent Press of Republic (IPR)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Independent Press of Republic (IPR) is a research-native open-access platform combining student research publishing, structured peer review, researcher matchmaking, and intellectual discourse without paywalls.",
          },
        },
        {
          "@type": "Question",
          name: "Who founded Independent Press of Republic and why?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Independent Press of Republic (IPR) was founded by Viraj Kadwe in 2026 to give high school, undergraduate, and independent researchers an accessible alternative to paywalled academic journals.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <head>
        {/* KaTeX CDN for Math Rendering */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css"
          integrity="sha384-n8MVd4RsNIBMW3Zksd/cgGfpO2lE8t2u15d31Jq5/Z11X6q9E1L2EaaA7n97Y1M"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-black text-white cursor-none selection:bg-white selection:text-black">
        <AppProvider>
          <LenisProvider>
            <GlobalCursor />
            {children}
          </LenisProvider>
        </AppProvider>
      </body>
    </html>
  );
}
