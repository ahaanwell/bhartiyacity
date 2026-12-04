import Image from "next/image";
import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

const masterPlanImage = "/nikoohomes10/master-plan.jpg";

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
            Nikoo Homes 10 master plan
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Discover the overall layout of this 6.8-acre Bhartiya City project
            with 4 towers and 580 homes. Request the master plan for detailed
            site-layout information.
          </p>
        </div>

        <div className="mx-auto max-w-[960px]">
          <article>
            <div className="relative aspect-[1.8] overflow-hidden bg-[#dedede]">
              {masterPlanImage ? (
                <Image
                  alt="Nikoo Homes 10 master plan at Bhartiya City"
                  className="object-contain blur-sm"
                  fill
                  sizes="(max-width: 768px) 100vw, 960px"
                  src={masterPlanImage}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(135deg,#d4d4d4_0%,#ededed_48%,#c9c9c9_100%)]"
                />
              )}
              <ProjectLeadButton
                ariaLabel="Request Nikoo Homes 10 master plan"
                className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-lg bg-[#ed1c24] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
                interest="Nikoo Homes 10 master plan request"
                modelBtnLabel="Request Master Plan"
                modelHeading="Request the Nikoo Homes 10 master plan"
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
            Master plan highlights
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Nikoo Homes 10 is a 6.8-acre residential development at Bhartiya
            City, planned with four towers, 580 homes and a 2B + G + 24 floor
            structure. The detailed master plan helps you understand how the
            residential blocks, shared spaces and access routes are arranged
            across the community.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Homes and residential towers
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Home options range from Studio to 4.5 BHK, including 1, 2, 3 and
            3.5 BHK configurations. Refer to the official plan for the exact
            placement of the towers and blocks.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Recreation and wellness
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            The project lists amenities such as a gymnasium, swimming pool,
            indoor games room, mini theater, tennis court, yoga pavilion,
            jogging track and kids activity zone. The detailed layout can help
            you locate these shared facilities within the community.
          </p>

          <h4 className="mt-7 text-lg font-bold text-gray-900 sm:text-xl">
            Access and everyday convenience
          </h4>
          <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
            Review the official master plan for confirmed entry points,
            internal circulation, parking and service access. EV charging
            points and CCTV monitoring are also among the listed project
            features.
          </p>
        </article>
      </div>
    </section>
  );
}
