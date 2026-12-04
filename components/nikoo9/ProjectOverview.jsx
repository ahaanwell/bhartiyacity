import {
  Building2,
  FileCheck2,
  IndianRupee,
  LayoutGrid,
  MapPin,
  Ruler,
} from "lucide-react";

const projectDetails = [
  { label: "Project", value: "Nikoo Homes 9", icon: Building2 },
  { label: "Project Type", value: "Apartments", icon: Building2 },
  {
    label: "Starting Price",
    value: "₹60 Lakhs onwards",
    icon: IndianRupee,
  },
  {
    label: "Unit Type",
    value: "Studio, 1, 2, 3 BHK & Loft",
    icon: LayoutGrid,
  },
  { label: "Unit Sizes", value: "On Request", icon: Ruler },
  { label: "Project Status", value: "New Launch", icon: FileCheck2 },
  { label: "Location", value: "KIADB, Bagalur", icon: MapPin },
  { label: "Builder", value: "Bhartiya City", icon: Building2 },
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
            Nikoo Homes 9 project details
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Review the available details for this new-launch apartment project
            in KIADB, Bagalur, including listed configurations and starting
            price.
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

        <article className="mx-auto mt-10 max-w-4xl border-t border-gray-200 pt-7 sm:mt-12 sm:pt-9">
          <h3 className="text-xl leading-tight font-bold text-gray-900 sm:text-2xl">
            About Nikoo Homes 9 apartments in Bagalur
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Nikoo Homes 9 is listed as a new-launch apartment project in KIADB,
            Bagalur. The available home options are Studio, 1, 2 and 3 BHK
            apartments, together with Loft options. The website listing shows a
            starting price of ₹60 Lakhs onwards.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            Apartment sizes, detailed project specifications, possession
            information and current availability are available on request.
            Please confirm the latest information with the project team.
          </p>
        </article>
      </div>
    </section>
  );
}
