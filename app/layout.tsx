import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://igorcardos0.github.io";
const title = "Igor de Souza Cardoso | Engenheiro de Software Full Stack";
const shareTitle = "Igor Cardoso — Engenheiro de Software Full Stack";
const shareDescription = "Engenheiro de software full stack em Indaiatuba, SP. Back-end, APIs, pagamentos e AWS em produção.";
const ogAlt = "Igor de Souza Cardoso — Engenheiro de Software Full Stack. Back-end, APIs, pagamentos e AWS.";
const description = "Engenheiro de software full stack em Indaiatuba, SP. Back-end, APIs, pagamentos e AWS. Veja projetos, experiência e como falar comigo.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Igor de Souza Cardoso · Portfólio",
  authors: [{ name: "Igor de Souza Cardoso", url: siteUrl }],
  creator: "Igor de Souza Cardoso",
  publisher: "Igor de Souza Cardoso",
  category: "technology",
  keywords: [
    "Igor de Souza Cardoso", "Igor Cardoso", "Engenheiro de Software", "Engenheiro de Software Full Stack",
    "Desenvolvedor Full Stack", "Desenvolvedor Back-end", "Software Engineer", "Full Stack Engineer",
    "Back-end", "APIs", "Integrações", "Sistemas de pagamento", "Pix", "AWS", "AWS Lambda", "Docker", "CI/CD",
    "NestJS", "Node.js", "Next.js", "React", "React Native", "TypeScript", "Python", "Laravel", "PostgreSQL",
    "Agentes de IA", "LangGraph", "LangChain", "Indaiatuba", "São Paulo",
  ],
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/", "x-default": "/" },
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    url: "/",
    title: shareTitle,
    description: shareDescription,
    siteName: "Igor de Souza Cardoso · Portfólio",
    firstName: "Igor",
    lastName: "de Souza Cardoso",
    username: "igor-s-cardoso",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: ogAlt, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [{ url: "/opengraph-image.png", alt: ogAlt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#111111",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Igor de Souza Cardoso",
    alternateName: "Igor Cardoso",
    url: siteUrl,
    image: `${siteUrl}/images/igor.webp`,
    jobTitle: "Engenheiro de Software Full Stack",
    description,
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "UniMAX — Centro Universitário Max Planck" },
      { "@type": "EducationalOrganization", name: "Trybe" },
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Engenheiro de Software",
      skills: "Back-end, APIs, integrações, sistemas de pagamento, AWS, Docker, CI/CD, TypeScript, Python",
    },
    address: { "@type": "PostalAddress", addressLocality: "Indaiatuba", addressRegion: "SP", addressCountry: "BR" },
    knowsLanguage: ["pt-BR", "en"],
    sameAs: ["https://www.linkedin.com/in/igor-s-cardoso", "https://github.com/igorcardos0"],
    knowsAbout: [
      "Back-end development", "APIs", "System integrations", "Payment systems", "Pix", "AWS", "AWS Lambda", "Docker",
      "CI/CD", "NestJS", "Node.js", "Next.js", "React", "React Native", "TypeScript", "Python", "Laravel", "PostgreSQL",
      "AI agents", "LangGraph", "LangChain",
    ],
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Igor de Souza Cardoso · Portfólio", inLanguage: ["pt-BR", "en"], publisher: { "@id": `${siteUrl}/#person` } },
      { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: title, description, inLanguage: "pt-BR", isPartOf: { "@id": `${siteUrl}/#website` }, mainEntity: { "@id": `${siteUrl}/#person` }, primaryImageOfPage: `${siteUrl}/opengraph-image.png` },
    ],
  };

  return (
    <html lang="pt-BR" className={`${sans.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
