"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";

const highlights = [
  { value: "6.8 Acres", label: "Project area" },
  { value: "580", label: "Homes" },
  { value: "Studio–4.5 BHK", label: "Layouts" },
];

export default function ProjectHero() {
  return (
    <section
      aria-labelledby="project-hero-title"
      className="bg-[#f7f6f3]"
      id="project-hero"
    >
        <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-10 lg:py-10">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
              Premium residences in North Bengaluru
            </p>

            <h1
              className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-[46px]"
              id="project-hero-title"
            >
              Nikoo Homes <span className="text-primary">10</span>
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-600 sm:text-base">
              <MapPin
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-primary"
              />
              Thanisandra, Bhartiya City
            </p>

            <p className="mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
              Find a home that fits your life, with thoughtfully planned studios
              to 4.5 BHK apartments.
            </p>

            <p
              className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-gray-600"
              id="hero-starting-price"
            >
              Starting from
              <strong className="text-2xl font-bold text-gray-900 sm:text-3xl">
                ₹1.45 Cr
              </strong>
              <span>onwards</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <ProjectLeadButton
                className="flex min-h-12 min-w-[150px] items-center justify-center gap-2 bg-[#c72f37] px-5 text-sm font-bold !text-white transition-colors hover:bg-[#9e202b]"
                interest="General Nikoo Homes 10 project enquiry"
                style={{ color: "#ffffff" }}
              >
                Enquire Now
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ProjectLeadButton>
              <a
                className="flex min-h-12 min-w-[150px] items-center justify-center border border-[#c72f37] px-5 text-sm font-bold text-[#c72f37] transition-colors hover:text-[#9e202b] hover:text-white"
                href="#project-highlights"
                style={{ color: "#c72f37" }}
              >
                Explore highlights
              </a>
            </div>

            <dl
              aria-label="Project highlights"
              className="mt-6 grid grid-cols-3 border-t border-gray-200 pt-4"
              id="project-highlights"
            >
              {highlights.map((highlight, index) => (
                <div
                  className={`pr-2 sm:pr-4 ${
                    index > 0 ? "border-l border-gray-200 pl-3 sm:pl-4" : ""
                  }`}
                  key={highlight.label}
                >
                  <dt className="text-[10px] leading-4 text-gray-500 sm:text-xs">
                    {highlight.label}
                  </dt>
                  <dd className="mt-1 text-xs leading-5 font-bold text-gray-900 sm:text-sm">
                    {highlight.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="relative order-1 h-[190px] overflow-hidden rounded-xl bg-gray-200 shadow-[0_16px_40px_rgba(30,35,30,0.12)] sm:h-[250px] lg:order-2 lg:h-[360px] xl:h-[400px]">
            <Image
              alt="Nikoo Homes 10 entrance at Bhartiya City"
              className="object-cover object-center"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              src="/nikoohomes10/banners/nikoohomes10.webp"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-4 py-3 shadow-sm sm:bottom-5 sm:left-5">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                Bhartiya City
              </span>
              <span className="mt-0.5 block text-sm font-bold text-gray-900">
                Nikoo Homes 10
              </span>
            </figcaption>
          </figure>
        </div>
    </section>
  );
}
