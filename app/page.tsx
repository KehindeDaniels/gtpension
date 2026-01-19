import GlassmorphismNavbar from "@/components/GlassmorphismNavbar";
import GTWorldAppSection from "@/components/GTWorldAppSection";
import HeroSection from "@/components/HeroSection";
import QuickGuidesSection from "@/components/QuickGuidesSection";
import RateOfReturnSection from "@/components/RateOfReturnSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FooterSection from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "GTPension - Best Pension Fund Manager in Nigeria | GTCO Pension Managers",
  description:
    "Secure your retirement with GTPension (Guaranty Trust Pension Managers). PenCom licensed pension fund administrator with 15+ years of consistent returns, ₦250B+ AUM. Open a pension account today.",
  keywords: [
    "GTPension",
    "GTCO Pension Managers",
    "Guaranty Trust Pension",
    "pension fund Nigeria",
    "retirement savings Nigeria",
    "PenCom licensed pension",
    "pension fund administrator",
    "RSA account Nigeria",
    "voluntary contribution pension",
    "pension transfer Nigeria",
    "best pension manager Nigeria",
    "GTCO pension",
    "contributory pension scheme",
    "retirement planning Nigeria",
    "pension fund returns",
    "micro pension Nigeria",
    "self employed pension",
  ],
  authors: [{ name: "GTCO Guaranty Trust Pension Managers" }],
  creator: "GTCO Guaranty Trust Pension Managers",
  publisher: "GTCO Guaranty Trust Pension Managers",

  // Open Graph metadata for social media sharing
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://www.gtpension.com",
    siteName: "GTPension - GTCO Pension Managers",
    title: "GTPension - Best Pension Fund Manager in Nigeria",
    description:
      "Secure your retirement with Nigeria's trusted pension fund manager. PenCom licensed, 15+ years experience, ₦250B+ AUM. Join 50,000+ satisfied customers.",
    images: [
      {
        url: "/og-image.jpg", // Add your actual image path
        width: 1200,
        height: 630,
        alt: "GTPension - Securing Your Retirement Future",
      },
    ],
  },

  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "GTPension - Best Pension Fund Manager in Nigeria",
    description:
      "Secure your retirement with Nigeria's trusted pension fund manager. PenCom licensed with 15+ years of consistent returns.",
    images: ["/twitter-image.jpg"], // Add your actual image path
    creator: "@GTPension", // Add your actual Twitter handle
  },

  // Verification tags (add your actual verification codes)
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },

  // Robots meta tag
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Additional metadata
  category: "Finance",
  classification: "Pension Fund Management",

  // Alternate languages (if you have multi-language support)
  alternates: {
    canonical: "https://www.gtpension.com",
    languages: {
      "en-NG": "https://www.gtpension.com",
    },
  },

  // App links (if you have mobile apps)
  // appleWebApp: {
  //   capable: true,
  //   title: "GTPension",
  //   statusBarStyle: "black-translucent",
  // },
};

// JSON-LD Structured Data for better SEO
export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "GTCO Guaranty Trust Pension Managers",
  alternateName: "GTPension",
  url: "https://www.gtpension.com",
  logo: "https://www.gtpension.com/logo.png", // Add your actual logo URL
  description:
    "Licensed pension fund administrator in Nigeria providing retirement savings and pension management services",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NG",
    addressLocality: "Lagos",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    availableLanguage: ["en"],
    areaServed: "NG",
  },
  sameAs: [
    "https://www.facebook.com/GTPension", // Add your actual social media URLs
    "https://twitter.com/GTPension",
    "https://www.linkedin.com/company/gtpension",
    "https://www.instagram.com/gtpension",
  ],
  parentOrganization: {
    "@type": "Corporation",
    name: "Guaranty Trust Holding Company",
    url: "https://www.gtcoplc.com",
  },
  offers: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "Pension Fund Management",
      description:
        "Contributory pension scheme, voluntary contributions, RSA transfers, and retirement planning services",
    },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "50000",
    bestRating: "5",
  },
};

// Add this to your page.tsx or layout.tsx
export default function Home() {
  return (
    <>
      {/* Add JSON-LD script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Your existing components */}
      <GlassmorphismNavbar />
      <HeroSection />
      <GTWorldAppSection />
      <RateOfReturnSection />
      <QuickGuidesSection />
      <WhyChooseUsSection />
      <FooterSection />
    </>
  );
}
