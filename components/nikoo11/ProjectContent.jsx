import Image from "next/image";
import {
  Activity,
  Baby,
  BatteryCharging,
  BriefcaseBusiness,
  Building2,
  Clapperboard,
  Cctv,
  Dumbbell,
  ExternalLink,
  FileCheck2,
  Footprints,
  Gamepad2,
  GraduationCap,
  Home,
  IndianRupee,
  LayoutGrid,
  MapPin,
  Music,
  Plane,
  PersonStanding,
  Ruler,
  School,
  ShoppingBag,
  Theater,
  Trophy,
  Video,
  Waves,
} from "lucide-react";
import { serializeJsonLd } from "@/lib/seo";
import { ProjectLeadButton } from "@/components/nikoo11/ProjectLeadModalProvider";

const projectFacts = [
  { label: "Project type", value: "Apartments", Icon: Building2 },
  { label: "Studio starting price", value: "₹1.45 Cr* onwards", Icon: IndianRupee },
  {
    label: "Configurations",
    value: "Studio, 1, 2, 3, 3.5, 4 & 4.5 BHK",
    Icon: LayoutGrid,
  },
  { label: "Unit sizes", value: "On request", Icon: Ruler },
  { label: "Project status", value: "New Launch", Icon: FileCheck2 },
  { label: "Land area", value: "6.8 acres", Icon: Ruler },
  { label: "Total homes", value: "580 units", Icon: Home },
  { label: "Floor structure", value: "2B + G + 24", Icon: Building2 },
  { label: "Towers", value: "4", Icon: Building2 },
  { label: "Total blocks", value: "On request", Icon: Building2 },
  { label: "Builder", value: "Bhartiya City", Icon: Building2 },
  { label: "Possession", value: "On request", Icon: FileCheck2 },
  { label: "RERA number", value: "Coming soon", Icon: FileCheck2 },
];

const priceRows = [
  { type: "Studio", price: "₹1.45 Cr* onwards" },
  { type: "1 BHK", price: "On request" },
  { type: "2 BHK", price: "On request" },
  { type: "3 BHK", price: "On request" },
  { type: "3.5 BHK", price: "On request" },
  { type: "4 BHK", price: "On request" },
  { type: "4.5 BHK", price: "On request" },
];

const floorPlans = [
  { type: "Studio", image: "/nikoohomes11/floorplans/studio.webp" },
  { type: "1 BHK", image: "/nikoohomes11/floorplans/1bhk.webp" },
  { type: "2 BHK", image: "/nikoohomes11/floorplans/2bhk.webp" },
  { type: "3 BHK", image: "/nikoohomes11/floorplans/3bhk.webp" },
  { type: "3.5 BHK", image: "/nikoohomes11/floorplans/3.5bhk.webp" },
  { type: "4 BHK", image: "/nikoohomes11/floorplans/4bhk.webp" },
  { type: "4.5 BHK", image: "/nikoohomes11/floorplans/4.5bhk.webp" },
];

const amenities = [
  { name: "Gymnasium", Icon: Dumbbell },
  { name: "Swimming pool", Icon: Waves },
  { name: "Yoga pavilion", Icon: PersonStanding },
  { name: "Video door phone", Icon: Video },
  { name: "Kids activity zone", Icon: Baby },
  { name: "Mini theater", Icon: Clapperboard },
  { name: "Aerobics room", Icon: Activity },
  { name: "Indoor games room", Icon: Gamepad2 },
  { name: "Club house", Icon: Building2 },
  { name: "Dance and music facilities", Icon: Music },
  { name: "24/7 CCTV monitoring", Icon: Cctv },
  { name: "Jogging track", Icon: Footprints },
  { name: "Tennis court", Icon: Trophy },
  { name: "Amphitheatre", Icon: Theater },
  { name: "EV charging points", Icon: BatteryCharging },
];

const nearbyPlaces = [
  {
    name: "Manyata Tech Park",
    category: "Employment",
    description:
      "A major work hub in North Bengaluru is among the destinations associated with the area.",
    Icon: BriefcaseBusiness,
  },
  {
    name: "Bhartiya Mall of Bengaluru",
    category: "Shopping and leisure",
    description:
      "Retail and entertainment options are part of the wider Bhartiya City township.",
    Icon: ShoppingBag,
  },
  {
    name: "Chaman Bhartiya School",
    category: "Education",
    description:
      "The school is one of the nearby education destinations noted for this locality.",
    Icon: School,
  },
  {
    name: "REVA University",
    category: "Higher education",
    description:
      "A North Bengaluru university is included among the area's education landmarks.",
    Icon: GraduationCap,
  },
  {
    name: "Kempegowda International Airport",
    category: "Airport access",
    description:
      "Road access toward the airport uses the expressway network; check live traffic before travelling.",
    Icon: Plane,
  },
];

const galleryImages = [
  {
    src: "/nikoohomes11/banner/nikoohomes11.webp",
    title: "Nikoo Homes 11",
    alt: "Nikoo Homes 11 at Bhartiya City",
  },
  {
    src: "/nikoohomes11/gallery/image1.webp",
    title: "Landscape and amenities",
    alt: "Nikoo Homes 11 landscape and amenity view",
  },
  {
    src: "/nikoohomes11/gallery/image2.webp",
    title: "Residential towers",
    alt: "Nikoo Homes 11 residential tower view",
  },
];

const faqs = [
  {
    question: "What is included in the Nikoo Homes 11 overview?",
    answer:
      "The supplied project information describes a new-launch apartment development at Bhartiya City in Thanisandra, with 6.8 acres, 580 homes, four towers and a 2B + G + 24 floor structure.",
  },
  {
    question: "Where is the project situated?",
    answer:
      "Nikoo Homes 11 is presented at Bhartiya City, Thanisandra, in North Bengaluru. Nearby references include Manyata Tech Park, Bhartiya Mall of Bengaluru, Chaman Bhartiya School and REVA University.",
  },
  {
    question: "Which apartment layouts are listed?",
    answer:
      "The listed choices are Studio, 1 BHK, 2 BHK, 3 BHK, 3.5 BHK, 4 BHK and 4.5 BHK. Ask the team for current unit sizes and approved drawings.",
  },
  {
    question: "How much does a home start from?",
    answer:
      "The Studio starting price is listed as ₹1.45 Cr* onwards. Prices for the other configurations are available on request and should be reconfirmed with the project team.",
  },
  {
    question: "What are the land area and tower details?",
    answer:
      "The provided figures are 6.8 acres of land, 580 homes, four towers and a 2B + G + 24 floor structure. Total block information is currently on request.",
  },
  {
    question: "Which amenities are listed for residents?",
    answer:
      "The listed facilities include a gymnasium, swimming pool, yoga pavilion, video door phone, kids activity zone, mini theater, aerobics room, indoor games room, club house, dance and music facilities, CCTV monitoring, jogging track, tennis court, amphitheatre and EV charging points.",
  },
  {
    question: "Can I get the floor plans and master plan?",
    answer:
      "Detailed unit drawings, sizes and the master plan can be requested from the project team. Confirm that any illustrative material you receive is the current approved version.",
  },
  {
    question: "What is known about possession and RERA?",
    answer:
      "Possession information is on request, and the RERA number is shown as coming soon. The project is listed as a new launch; check with the team for official updates.",
  },
];

const faqSchema = {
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

function SectionHeading({ eyebrow, title, description, centered = false, id }) {
  return (
    <div className={`mb-8 max-w-3xl sm:mb-10 ${centered ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
        {eyebrow}
      </p>
      <h2
        className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function ProjectHero() {
  return (
    <section className="bg-[#f7f6f3]" id="project-hero">
      <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-10 lg:py-10">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            A new address in North Bengaluru
          </p>
          <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-[46px]">
            Nikoo Homes <span className="text-primary">11</span>
          </h1>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-600 sm:text-base">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
            Thanisandra, Bhartiya City
          </p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
            Explore a range of apartment choices, from a Studio to 4.5 BHK, in
            a 6.8-acre residential community planned within Bhartiya City.
          </p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-gray-600">
            Studio homes from
            <strong className="text-2xl font-bold text-gray-900 sm:text-3xl">
              ₹1.45 Cr*
            </strong>
            <span>onwards</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ProjectLeadButton
              className="flex min-h-12 min-w-[150px] items-center justify-center bg-[#c72f37] px-5 text-sm font-bold text-white transition-colors hover:bg-[#9e202b]"
              interest="General Nikoo Homes 11 enquiry"
              style={{ color: "#ffffff" }}
            >
              Enquire about Nikoo Homes 11
            </ProjectLeadButton>
            <a
              className="flex min-h-12 min-w-[150px] items-center justify-center border border-[#c72f37] px-5 text-sm font-bold text-[#c72f37] transition-colors hover:bg-red-50"
              href="#overview"
            >
              View project facts
            </a>
          </div>
          <dl className="mt-6 grid grid-cols-3 border-t border-gray-200 pt-4">
            {[
              ["6.8 acres", "Land area"],
              ["580", "Homes"],
              ["Studio–4.5 BHK", "Layouts"],
            ].map(([value, label], index) => (
              <div
                className={`pr-2 sm:pr-4 ${index ? "border-l border-gray-200 pl-3 sm:pl-4" : ""}`}
                key={label}
              >
                <dt className="text-[10px] leading-4 text-gray-500 sm:text-xs">
                  {label}
                </dt>
                <dd className="mt-1 text-xs leading-5 font-bold text-gray-900 sm:text-sm">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative order-1 h-[190px] overflow-hidden rounded-xl bg-gray-200 shadow-[0_16px_40px_rgba(30,35,30,0.12)] sm:h-[250px] lg:order-2 lg:h-[360px] xl:h-[400px]">
          <Image
            alt="Nikoo Homes 11 at Bhartiya City"
            className="object-cover object-center"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 56vw"
            src="/nikoohomes11/banner/nikoohomes11.webp"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-4 py-3 shadow-sm sm:bottom-5 sm:left-5">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">
              Bhartiya City
            </span>
            <span className="mt-0.5 block text-sm font-bold text-gray-900">
              Nikoo Homes 11
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ProjectOverview() {
  return (
    <section
      aria-labelledby="project-overview-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="overview"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeading
          centered
          description="Key figures, home types and project status are gathered here to make the current Nikoo Homes 11 information easy to review."
          eyebrow="At a glance"
          id="project-overview-title"
          title="Nikoo Homes 11 project information"
        />
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {projectFacts.map(({ label, value, Icon }) => (
            <div
              className="flex min-h-[88px] items-start gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-[0_4px_14px_rgba(27,39,58,0.04)] sm:p-4"
              key={label}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-primary">
                <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <dt className="text-[11px] leading-4 font-medium text-gray-500 sm:text-xs">
                  {label}
                </dt>
                <dd className="mt-1 text-xs leading-4 font-bold text-gray-900 sm:text-sm sm:leading-5">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
        <article className="mx-auto mt-10 max-w-4xl border-t border-gray-200 pt-7 sm:mt-12 sm:pt-9">
          <h3 className="text-xl leading-tight font-bold text-gray-900 sm:text-2xl">
            A closer look at the homes
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            The project information provided for Nikoo Homes 11 describes a
            Bhartiya City apartment community in Thanisandra, North Bengaluru.
            It lists 580 homes across four towers on 6.8 acres, with a 2B + G +
            24 floor arrangement. Home types run from Studio through 4.5 BHK.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            The listed Studio price begins at ₹1.45 Cr* onwards. Unit sizes,
            block totals and possession details are available on request, while
            the RERA number is marked as coming soon. Confirm current details
            with the team before making a decision.
          </p>
        </article>
      </div>
    </section>
  );
}

export function ProjectPrice() {
  return (
    <section
      aria-labelledby="project-price-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="price"
    >
      <div className="mx-auto max-w-[1120px]">
        <SectionHeading
          centered
          description="The starting figure below applies to Studio homes; pricing for the remaining layouts has not been specified and can be requested."
          eyebrow="Pricing and layouts"
          id="project-price-title"
          title="Nikoo Homes 11 price guide"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {priceRows.map(({ type, price }) => (
            <article
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-[#f7f8fa] p-4"
              key={type}
            >
              <div>
                <h3 className="text-sm font-bold text-gray-900">{type}</h3>
                <p className="mt-1 text-xs text-gray-500">Unit size: On request</p>
              </div>
              <span className="text-right text-xs font-semibold text-primary">
                {price}
              </span>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#f7f8fa] p-4 sm:flex-row sm:items-center sm:p-5">
          <p className="max-w-2xl text-sm leading-6 text-gray-600">
            Prices, sizes and availability can change. Ask the team for the
            latest price sheet and unit-specific information.
          </p>
          <ProjectLeadButton
            className="enquiry-button shrink-0"
            interest="Nikoo Homes 11 pricing, sizes, and availability"
            modelBtnLabel="Request Pricing"
            modelHeading="Request Nikoo Homes 11 price details"
          >
            Request current pricing
          </ProjectLeadButton>
        </div>
      </div>
    </section>
  );
}

export function ProjectFloorPlans() {
  return (
    <section
      aria-labelledby="project-floor-plans-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="floor-plans"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 max-w-3xl sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Floor plans & layouts
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-floor-plans-title"
          >
            Nikoo Homes 11 floor plans
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Review the Studio to 4.5 BHK options at Bhartiya City in
            Thanisandra. Request confirmed unit sizes and drawings for your
            preferred layout.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {floorPlans.map(({ type, image }) => (
            <article className="overflow-hidden bg-white" key={type}>
              <div className="relative aspect-[1.4] bg-white">
                <Image
                  alt={`${type} floor plan for Nikoo Homes 11`}
                  className="object-contain blur-sm"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={image}
                />
                <ProjectLeadButton
                  ariaLabel={`Request ${type} layout details for Nikoo Homes 11`}
                  className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-3 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
                  interest={`Nikoo Homes 11 ${type} floor plan and unit size request`}
                  modelBtnLabel="Request Floor Plan"
                  modelHeading={`Request the ${type} floor plan`}
                >
                  {type} Floor Plan
                </ProjectLeadButton>
              </div>
            </article>
          ))}
        </div>
        <article className="mx-auto mt-12 max-w-4xl border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl">
            Apartment layouts at Nikoo Homes 11
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            The configuration list includes Studio, 1, 2, 3, 3.5, 4 and 4.5
            BHK homes. Compare the room arrangement, usable dimensions,
            ventilation and storage shown on the latest official drawing before
            selecting a layout.
          </p>
          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            What to check in each layout
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Review how the living and dining rooms, bedrooms, kitchen and
            storage work for your household. Verify usable areas, window
            placement, balconies and utility spaces on the project drawing.
          </p>
          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Get the latest drawings
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Unit sizes and detailed plans are available on request. Use the
            enquiry on your preferred configuration to ask the team for current
            dimensions and approved layout information.
          </p>
        </article>
      </div>
    </section>
  );
}

export function ProjectMasterPlan() {
  return (
    <section
      aria-labelledby="project-master-plan-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="master-plan"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 max-w-3xl sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Project layout
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-master-plan-title"
          >
            Nikoo Homes 11 master plan
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            View the supplied master plan for the 6.8-acre development,
            described as four towers with 580 homes. Contact the team to confirm
            current site-layout details.
          </p>
        </div>
        <div className="mx-auto max-w-[960px]">
          <article>
            <div className="relative aspect-[1.8] overflow-hidden bg-[#dedede]">
              <Image
                alt="Nikoo Homes 11 master plan at Bhartiya City"
                className="object-contain blur-sm"
                fill
                sizes="(max-width: 768px) 100vw, 960px"
                src="/nikoohomes11/master-plan.jpg"
              />
              <ProjectLeadButton
                ariaLabel="Request Nikoo Homes 11 master plan"
                className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
                interest="Nikoo Homes 11 master plan request"
                modelBtnLabel="Request Master Plan"
                modelHeading="Request the Nikoo Homes 11 master plan"
              >
                Request Detailed Master Plan
              </ProjectLeadButton>
            </div>
          </article>
          <p className="mt-4 text-center text-sm leading-7 text-gray-600 sm:text-base">
            <strong className="font-semibold text-gray-900">Land area:</strong>{" "}
            6.8 acres <span aria-hidden="true">·</span>{" "}
            <strong className="font-semibold text-gray-900">Towers:</strong> 4{" "}
            <span aria-hidden="true">·</span>{" "}
            <strong className="font-semibold text-gray-900">Homes:</strong> 580
          </p>
        </div>
        <article className="mx-auto mt-12 max-w-4xl border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl">
            Understanding the site plan
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            The project details list 6.8 acres, four towers, 580 homes and a
            2B + G + 24 floor structure. The master plan provides a way to
            review how residential buildings, shared areas and internal routes
            relate to one another.
          </p>
          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Homes and tower arrangement
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Layout choices range from Studio to 4.5 BHK, with 1, 2, 3 and 3.5
            BHK options as well. Refer to the approved plan for tower and block
            positions.
          </p>
          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Shared facilities and access
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            The listed amenities include fitness, leisure and family spaces.
            Ask the project team to confirm facility locations, entry points,
            circulation and service access against the latest plan.
          </p>
          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Get the current master plan
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Request the latest project drawing before relying on site-layout
            information. Project plans and specifications may be revised.
          </p>
        </article>
      </div>
    </section>
  );
}

export function ProjectAmenities() {
  return (
    <section
      aria-labelledby="project-amenities-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="amenities"
    >
      <div className="mx-auto max-w-[1120px]">
        <SectionHeading
          centered
          description="The current project information lists facilities for fitness, recreation, family activities and shared community use."
          eyebrow="Everyday lifestyle"
          id="project-amenities-title"
          title="Amenities listed for Nikoo Homes 11"
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {amenities.map(({ name, Icon }) => (
            <li
              className="flex min-h-20 items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-[0_4px_14px_rgba(27,39,58,0.04)]"
              key={name}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-gray-800">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProjectLocation() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Bhartiya%20City%2C%20Thanisandra%2C%20Bengaluru";
  const embedUrl =
    "https://maps.google.com/maps?q=Bhartiya%20City%2C%20Thanisandra%2C%20Bengaluru&z=14&output=embed";

  return (
    <section
      aria-labelledby="project-location-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="location"
    >
      <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div>
          <SectionHeading
            description="The project is associated with Bhartiya City in Thanisandra, North Bengaluru."
            eyebrow="Find the address"
            id="project-location-title"
            title="Nikoo Homes 11 at Bhartiya City"
          />
          <div className="rounded-xl border border-gray-200 bg-[#f7f8fa] p-5 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-primary">
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Project location
            </p>
            <h3 className="mt-1 text-lg font-bold text-gray-900">
              Bhartiya City
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Thanisandra, North Bengaluru
            </p>
            <a
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              href={mapUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in Google Maps
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#f7f8fa]">
          <iframe
            allowFullScreen
            className="aspect-[4/3] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={embedUrl}
            title="Map showing Bhartiya City in Thanisandra, Bengaluru"
          />
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1120px] sm:mt-16">
        <SectionHeading
          description="The area is connected to workplaces, retail, education and airport routes across North Bengaluru. Check live maps for current journey times."
          eyebrow="Around the neighbourhood"
          title="Nearby destinations and connectivity"
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nearbyPlaces.map(({ name, category, description, Icon }) => (
            <li
              className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#f7f8fa] p-4 sm:p-5"
              key={name}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-gray-500">{category}</p>
                <h3 className="mt-1 text-sm font-bold text-gray-900">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-5 text-gray-500">
          Distances and travel durations are not specified; use live directions
          to review current routes and traffic conditions.
        </p>
      </div>
    </section>
  );
}

export function ProjectGallery() {
  return (
    <section
      aria-labelledby="project-gallery-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="gallery"
    >
      <div className="mx-auto max-w-[1120px]">
        <SectionHeading
          centered
          description="View the Nikoo Homes 11 project images supplied for this page."
          eyebrow="Visual impressions"
          id="project-gallery-title"
          title="Explore the Bhartiya City setting"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <a
              aria-label={`View full-size image: ${image.title}`}
              className="group relative block aspect-[1.55] overflow-hidden rounded-xl bg-gray-200 shadow-[0_8px_24px_rgba(27,39,58,0.08)]"
              href={image.src}
              key={image.src}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt={image.alt}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                src={image.src}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pb-4 pt-12"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
                  Nikoo Homes 11
                </span>
                <span className="mt-1 block text-sm font-bold text-white sm:text-base">
                  {image.title}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectFaq() {
  return (
    <section
      aria-labelledby="project-faq-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="project-faqs"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <div className="mx-auto max-w-[960px]">
        <SectionHeading
          centered
          description="Answers to common questions using the project information currently available."
          eyebrow="Project Q&A"
          id="project-faq-title"
          title="Nikoo Homes 11 FAQs"
        />
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white open:border-[#d8b7b9]"
              key={faq.question}
              open={index === 0}
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden sm:px-6">
                <span className="hidden text-xs font-bold tracking-wider text-primary sm:inline">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-semibold text-gray-900 sm:text-base">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-lg font-medium text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="border-t border-gray-100 px-4 py-4 text-sm leading-7 text-gray-600 sm:px-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
