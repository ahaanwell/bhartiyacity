import {
  Building2,
  FileCheck2,
  Home,
  IndianRupee,
  LayoutGrid,
  MapPin,
  Ruler,
} from "lucide-react";

const projectDetails = [
  { label: "Project", value: "Nikoo Homes 10", icon: Building2 },
  { label: "Project Type", value: "Apartments", icon: Building2 },
  {
    label: "Studio Starting Price",
    value: "₹ 1.45 Cr* Onwards",
    icon: IndianRupee,
  },
  {
    label: "Unit Type",
    value: "Studio, 1, 2, 3, 3.5, 4 & 4.5 BHK",
    icon: LayoutGrid,
  },
  { label: "Unit Sizes", value: "On Request", icon: Ruler },
  { label: "Project Status", value: "New Launch", icon: FileCheck2 },
  { label: "Land Area", value: "6.8 Acres", icon: Ruler },
  { label: "Total Units", value: "580 Units", icon: Home },
  { label: "Floor Structure", value: "2B + G + 24", icon: Building2 },
  { label: "Total Towers", value: "4 Towers", icon: Building2 },
  { label: "Total Blocks", value: "On Request", icon: Building2 },
  { label: "Builder", value: "Bhartiya City", icon: Building2 },
  { label: "Possession", value: "On Request", icon: FileCheck2 },
  { label: "RERA Number", value: "Coming Soon", icon: FileCheck2 },
];

export default function ProjectOverview() {
  return (
    <section
      aria-labelledby="project-overview-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="overview"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Project Overview
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-overview-title"
          >
            Nikoo Homes 10 project details
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Explore key information about this new-launch apartment project in
            Thanisandra, including pricing, apartment configurations, land
            area, towers, and possession details.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {projectDetails.map((detail) => {
            const Icon = detail.icon;

            return (
              <div
                className="flex min-h-[88px] items-start gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-[0_4px_14px_rgba(27,39,58,0.04)] sm:p-4"
                key={detail.label}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-primary">
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <dt className="text-[11px] leading-4 font-medium text-gray-500 sm:text-xs">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-xs leading-4 font-bold text-gray-900 sm:text-sm sm:leading-5">
                    {detail.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>

        <div className="mx-auto mt-10 max-w-4xl border-t border-gray-200 pt-7 sm:mt-12 sm:pt-9">
          <h3 className="text-xl leading-tight font-bold text-gray-900 sm:text-2xl">
            About Nikoo Homes 10 apartments in Thanisandra
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Nikoo Homes 10 is a new-launch apartment project at Bhartiya City
            in Thanisandra, North Bengaluru. Home options include Studio, 1, 2,
            3, 3.5, 4, and 4.5 BHK configurations. The 6.8-acre project has 580
            units across four towers, with a 2B + G + 24 floor structure.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            The studio starting price is ₹1.45 Cr* onwards. Unit sizes, total
            block details, and possession information are available on
            request. RERA details will be shared when announced.
          </p>
        </div>
      </div>
    </section>
  );
}
