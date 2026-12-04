import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

export default function ProjectMasterPlan() {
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
            Nikoo Homes 9 master plan
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Request the official master plan to review the project layout and
            site details. A verified plan image is not currently available on
            this page.
          </p>
        </div>

        <div className="mx-auto max-w-[960px]">
          <article className="relative aspect-[1.8] overflow-hidden bg-[#dedede]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(135deg,#d4d4d4_0%,#ededed_48%,#c9c9c9_100%)]"
            />
            <ProjectLeadButton
              ariaLabel="Request Nikoo Homes 9 master plan"
              className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
              interest="Nikoo Homes 9 master plan request"
              modelBtnLabel="Request Master Plan"
              modelHeading="Request the Nikoo Homes 9 master plan"
            >
              Request Detailed Master Plan
            </ProjectLeadButton>
          </article>
        </div>

        <article className="mx-auto mt-12 max-w-4xl border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl">
            Nikoo Homes 9 project layout
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Tower positions, open spaces, parking arrangements and the exact
            placement of shared facilities should be confirmed from the
            official project plan. Request the latest master plan for verified
            site information.
          </p>
        </article>
      </div>
    </section>
  );
}
