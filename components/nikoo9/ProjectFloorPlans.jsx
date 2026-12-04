import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

const floorPlanTypes = ["Studio", "1 BHK", "2 BHK", "3 BHK", "Loft"];

export default function ProjectFloorPlans() {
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
            Nikoo Homes 9 floor plans
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Floor plan drawings and unit sizes are available on request. Choose
            a configuration to ask the project team for its latest layout
            details.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {floorPlanTypes.map((type) => (
            <article
              className="relative aspect-[1.4] overflow-hidden bg-[#dedede]"
              key={type}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(135deg,#d4d4d4_0%,#ededed_48%,#c9c9c9_100%)]"
              />
              <ProjectLeadButton
                ariaLabel={`Request Nikoo Homes 9 ${type} floor plan`}
                className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-3 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
                interest={`Nikoo Homes 9 ${type} floor plan and unit size request`}
                modelBtnLabel="Request Floor Plan"
                modelHeading={`Request the Nikoo Homes 9 ${type} floor plan`}
              >
                {type} Floor Plan
              </ProjectLeadButton>
            </article>
          ))}
        </div>

        <article className="mx-auto mt-12 max-w-4xl border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl">
            Apartment layouts at Nikoo Homes 9
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            The listed home options include Studio, 1, 2 and 3 BHK apartments,
            along with Loft options. Detailed drawings and unit dimensions are
            not included in the current listing, so request the official plan
            for the configuration you are considering.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Request unit sizes and drawings
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Ask the project team to confirm the latest floor plan, dimensions,
            usable space and availability for each home type.
          </p>
        </article>
      </div>
    </section>
  );
}
