
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const siteUrl =
  "https://muhammad-naveed-portfolio-two.vercel.app";

const isPreview =
  process.env.VERCEL_ENV === "preview";

const title =
  "Muhammad Naveed | SEO Specialist, Technical SEO & AEO/GEO";

const description =
  "Muhammad Naveed is an SEO Specialist in Lahore, Pakistan, with hands-on experience in Technical SEO, Local SEO, On-Page SEO, Off-Page SEO, AEO and GEO for US and Pakistani businesses. Explore SEO case studies, client projects and measurable search performance.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: title,

  description: description,

  applicationName: "Muhammad Naveed SEO Portfolio",

  authors: [
    {
      name: "Muhammad Naveed",
      url: siteUrl,
    },
  ],

  creator: "Muhammad Naveed",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: !isPreview,
    follow: !isPreview,
    googleBot: {
      index: !isPreview,
      follow: !isPreview,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/icon.png",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Naveed | SEO Specialist",
    title: title,
    description: description,
    images: [
      {
        url: "/og-image.png",
        alt: "Muhammad Naveed SEO Specialist Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    images: ["/og-image.png"],
  },

  verification: {
    google: "1cERbHBiFWmzqpXx-KO0UrD2yXWgvexuaa5ij7xeDgo",
  },

  category: "Digital Marketing",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",

  "@id": `${siteUrl}/#profile`,

  url: siteUrl,

  name: "Muhammad Naveed SEO Portfolio",

  mainEntity: {
    "@type": "Person",

    "@id": `${siteUrl}/#person`,

    name: "Muhammad Naveed",

    jobTitle: "SEO Specialist",

    url: siteUrl,

    description:
      "SEO Specialist with experience in Technical SEO, Local SEO, On-Page SEO, Off-Page SEO and AI Search Optimization.",

    sameAs: [
      "https://www.linkedin.com/in/hafiz-muhammad-naveed-410291384",
    ],

    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },

    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Superior University",
    },

    knowsAbout: [
      "Search Engine Optimization",
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Local SEO",
      "Answer Engine Optimization",
      "Generative Engine Optimization",
      "AI Search Optimization",
      "Query Fan-Out Optimization",
      "Crawl Budget Optimization",
      "Canonicalization",
      "Structured Data",
      "Core Web Vitals",
      "Content Pruning",
      "Content Decay Recovery",
      "Search Intent Mapping",
      "Internal Link Siloing",
      "Programmatic SEO",
      "Digital PR",
      "Link Building",
      "Google Business Profile",
      "Google Search Console",
      "Google Analytics 4",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geist.className} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}
      </body>
    </html>
  );
}
