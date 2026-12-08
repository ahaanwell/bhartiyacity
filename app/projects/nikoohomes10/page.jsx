
import ProjectHeader from "@/components/nikoo10/ProjectHeader";
import ProjectHero from "@/components/nikoo10/ProjectHero";
import ProjectOverview from "@/components/nikoo10/ProjectOverview";
import ProjectAmenities from "@/components/nikoo10/ProjectAmenities";
import ProjectFaq from "@/components/nikoo10/ProjectFaq";
import ProjectFloorPlans from "@/components/nikoo10/ProjectFloorPlans";
import ProjectFooter from "@/components/nikoo10/ProjectFooter";
import ProjectGallery from "@/components/nikoo10/ProjectGallery";
import ProjectMasterPlan from "@/components/nikoo10/ProjectMasterPlan";
import ProjectLeadModalProvider from "@/components/nikoo10/ProjectLeadModalProvider";
import ProjectLocation from "@/components/nikoo10/ProjectLocation";
import ProjectPrice from "@/components/nikoo10/ProjectPrice";

import {
  createPageMetadata,
  ORGANIZATION_ID,
  PROJECT_PATH,
  PROJECT_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_PATH,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const pageTitle =
  "Bhartiya City Nikoo Homes 10 | Price, Floor Plans & Amenities";

const pageDescription =
  "Bhartiya City Nikoo Homes 10 in Thanisandra, North Bengaluru. Explore apartment configurations, prices starting at ₹1.45 Cr*, floor plans, amenities and project details.";

export const metadata = createPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: PROJECT_PATH,
  socialTitle: pageTitle,
  keywords: [
    "Nikoo Homes 10",
    "Nikoo Homes 10 price",
    "Nikoo Homes 10 floor plans",
    "Nikoo Homes 10 amenities",
    "Nikoo Homes 10 location",
    "Bhartiya City apartments",
    "apartments in Thanisandra Bengaluru",
  ],
});

const projectStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      "@id": `${PROJECT_URL}#apartment-complex`,
      name: "Nikoo Homes 10",
      description: pageDescription,
      url: PROJECT_URL,
      image: [
        `${SITE_URL}${SOCIAL_IMAGE_PATH}`,
        `${SITE_URL}/nikoohomes10/gallery/nikoo-homes10.webp`,
        `${SITE_URL}/nikoohomes10/gallery/nikoo-homes-10.webp`,
        `${SITE_URL}/nikoohomes10/master-plan.jpg`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bhartiya City, Thanisandra",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      amenityFeature: [
        "Gymnasium",
        "Swimming pool",
        "Yoga pavilion",
        "Video door phone",
        "Kids activity zone",
        "Mini theater",
        "Aerobics room",
        "Indoor games room",
        "Club house",
        "Dance and music facilities",
        "24/7 CCTV monitoring",
        "Jogging track",
        "Tennis court",
        "Amphitheatre",
        "EV charging points",
      ].map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
      additionalProperty: [
        { "@type": "PropertyValue", name: "Land area", value: "6.8 acres" },
        { "@type": "PropertyValue", name: "Towers", value: "4" },
        { "@type": "PropertyValue", name: "Homes", value: "580" },
        {
          "@type": "PropertyValue",
          name: "Floor structure",
          value: "2B + G + 24",
        },
        {
          "@type": "PropertyValue",
          name: "Apartment configurations",
          value: "Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PROJECT_URL}#webpage`,
      url: PROJECT_URL,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": `${PROJECT_URL}#apartment-complex`,
      },
      mainEntity: {
        "@id": `${PROJECT_URL}#apartment-complex`,
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      breadcrumb: {
        "@id": `${PROJECT_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PROJECT_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_NAME,
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Nikoo Homes 10",
          item: PROJECT_URL,
        },
      ],
    },
  ],
};

export default function ProjectPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(projectStructuredData),
        }}
      />
      <ProjectLeadModalProvider>
        <ProjectHeader />
        <main>
          <ProjectHero />
          <ProjectOverview />
          <ProjectPrice />
          <ProjectFloorPlans />
          <ProjectMasterPlan />
          <ProjectAmenities />
          <ProjectLocation />
          <ProjectGallery />
          <ProjectFaq />
        </main>
        <ProjectFooter />
      </ProjectLeadModalProvider>
    </>
  );
}