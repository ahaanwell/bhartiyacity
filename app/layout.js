import { Poppins } from "next/font/google";
import "./globals.css";
import { CONTACT_PHONE } from "@/lib/contactInfo";
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_PATH,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nikoo Homes in North Bengaluru",
    template: "%s | Bhartiya City",
  },
  description:
    "Explore Nikoo Homes residences at Bhartiya City in North Bengaluru. Compare project details, apartment configurations, pricing, amenities and locations.",
  keywords: [
    "Nikoo Homes",
    "Nikoo Homes projects",
    "Bhartiya City",
    "apartments in North Bengaluru",
    "Thanisandra apartments",
    "Bengaluru residential projects",
  ],
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: "origin-when-cross-origin",
  verification: {
    google: "HXbNTE_EHjY9wCPGMlRhsf0TiEF_eAWobufglqWXwdI",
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
  openGraph: {
    title: "Nikoo Homes in North Bengaluru | Bhartiya City",
    description:
      "Explore Nikoo Homes residences at Bhartiya City in North Bengaluru. Compare project details, apartment configurations, pricing, amenities and locations.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikoo Homes in North Bengaluru | Bhartiya City",
    description:
      "Explore Nikoo Homes residences at Bhartiya City in North Bengaluru. Compare project details, apartment configurations, pricing, amenities and locations.",
    images: [SOCIAL_IMAGE_PATH],
  },
};

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.webp`,
      },
      areaServed: {
        "@type": "City",
        name: "Bengaluru",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT_PHONE,
        contactType: "sales enquiries",
        areaServed: "IN",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: {
        "@id": ORGANIZATION_ID,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteStructuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
