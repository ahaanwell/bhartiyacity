import Image from "next/image";
import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

const floorPlans = [
  { type: "Studio", image: "/nikoohomes10/floorplans/studio.webp" },
  { type: "1 BHK", image: "/nikoohomes10/floorplans/1bhk.webp" },
  { type: "2 BHK", image: "/nikoohomes10/floorplans/2bhk.webp" },
  { type: "3 BHK", image: "/nikoohomes10/floorplans/3bhk.webp" },
  { type: "3.5 BHK", image: "/nikoohomes10/floorplans/3.5bhk.webp" },
  { type: "4 BHK", image: "/nikoohomes10/floorplans/4bhk.webp" },
  { type: "4.5 BHK", image: "/nikoohomes10/floorplans/4.5bhk.webp" },
];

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
            Nikoo Homes 10 floor plans
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Explore Studio to 4.5 BHK apartment configurations at Bhartiya City,
            Thanisandra. Detailed floor plan drawings and unit sizes are
            available on request.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {floorPlans.map(({ type, image }) => (
            <article className="overflow-hidden bg-white" key={type}>
              <div className="relative aspect-[1.4] bg-white">
                <Image
                  alt={`${type} floor plan drawing for Nikoo Homes 10`}
                  className="object-contain blur-sm"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={image}
                />
                <ProjectLeadButton
                  ariaLabel={`Request ${type} floor plan`}
                  className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-3 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
                  interest={`${type} floor plan and unit size request`}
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
            Apartment layouts at Nikoo Homes 10
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Nikoo Homes 10 offers a choice of Studio, 1, 2, 3, 3.5, 4 and 4.5
            BHK configurations at Bhartiya City in Thanisandra. The project
            spans 6.8 acres and includes 580 homes across four towers. This
            range of layouts gives homebuyers options to consider for different
            household sizes and space requirements.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Compare the floor plan details
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            When reviewing a layout, consider how the living and dining areas,
            bedrooms, kitchen, bathrooms and storage fit your everyday routine.
            Check the dimensions and usable area shown on the official drawing,
            along with the placement of windows, balconies and utility spaces.
            These details can vary between configurations.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Request unit sizes and drawings
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Unit sizes and detailed floor plan drawings are available on
            request. Use the floor plan enquiry for your preferred
            configuration to get the latest dimensions and layout information
            from the project team.
          </p>
        </article>
      </div>
    </section>
  );
}
