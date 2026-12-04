import Header from "../components/Header";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import LaunchBanner from "../components/LaunchBanner";
import About from "../components/About";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import {
  createPageMetadata,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const pageDescription =
  "Explore Nikoo Homes at Bhartiya City in North Bengaluru. Compare project details, apartment configurations, prices and amenities, then contact the team for current information.";

export const metadata = createPageMetadata({
  title: "Nikoo Homes Projects in North Bengaluru",
  description: pageDescription,
  path: "/",
  keywords: [
    "Nikoo Homes Bengaluru",
    "Nikoo Homes projects",
    "Bhartiya City apartments",
    "North Bengaluru apartments",
    "Nikoo Homes price and floor plans",
  ],
});

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Nikoo Homes Projects in North Bengaluru",
    description: pageDescription,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": ORGANIZATION_ID,
    },
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredData),
        }}
      />
      <main>
        <Hero />
        <Projects />
        <LaunchBanner />
        <About />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
