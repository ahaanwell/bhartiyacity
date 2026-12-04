import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

export default function ProjectAmenities() {
  return (
    <section
      aria-labelledby="project-amenities-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="amenities"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Amenities & lifestyle
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-amenities-title"
          >
            Amenities at Nikoo Homes 9
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Request the current project amenities list and details from the
            project team.
          </p>
        </div>

        <article className="mx-auto max-w-3xl border-y border-gray-200 py-7 text-center">
          <h3 className="text-lg font-bold text-gray-900 sm:text-xl">
            Get verified amenity information
          </h3>
          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            Specific amenities have not been listed in the project information
            currently available on this website. Contact the team for the
            confirmed amenity schedule and updates.
          </p>
          <ProjectLeadButton
            ariaLabel="Request Nikoo Homes 9 amenities information"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
            interest="Nikoo Homes 9 amenities information"
            modelHeading="Request Nikoo Homes 9 Amenities Information"
            modelBtnLabel="Request Amenities"
          >
            Request Amenities
          </ProjectLeadButton>
        </article>
      </div>
    </section>
  );
}
