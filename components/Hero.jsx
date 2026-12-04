import Image from "next/image";
import Link from "next/link";
import { CONTACT_PHONE } from "@/lib/contactInfo";

export default function Hero() {
  return (
    <section
      className="flex min-h-[calc(100vh-72px)] items-center overflow-hidden bg-[linear-gradient(135deg,#fafafa_0%,#f1f3f4_100%)] lg:h-[calc(100vh-72px)] lg:max-h-[calc(100vh-72px)]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid h-full w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-4 py-8 md:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-10 xl:gap-16">
        <div className="max-w-[650px]">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-[#b72a35]">
            Premium residences in North Bangalore
          </p>
          <h1
            id="hero-heading"
            className="max-w-[620px] text-[38px] leading-[1.02] font-bold tracking-[-1.8px] text-[#1d2025] sm:text-[48px] lg:text-3xl xl:text-4xl"
          >
            Discover your home at{" "}
            <span className="block text-[#b72a35]">Nikoo Homes</span>
          </h1>
          <p className="mt-4 max-w-[590px] text-sm leading-6 text-[#60656d] sm:text-base sm:leading-7 lg:mt-5 lg:text-[17px]">
            Explore thoughtfully planned residences across Nikoo Homes projects
            at Bhartiya City. Find the right home, compare configurations and
            receive project guidance from a single place.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-6">
            <Link
                href="/projects"
                style={{ color: "#ffffff" }}
                className="flex min-h-12 min-w-[150px] items-center justify-center bg-[#c72f37] px-5 text-sm font-bold !text-white transition-colors hover:bg-[#9e202b]"
              >
                Explore Projects →
              </Link>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="flex min-h-12 min-w-[150px] items-center justify-center border border-[#c72f37] px-5 text-sm font-bold text-[#c72f37] transition-colors hover:text-[#9e202b] hover:text-white"
              style={{ color: "#c72f37" }}
            >
              Request a Call
            </a>
          </div>

          <div
            className="mt-5 hidden grid-cols-3 border-t border-[#dedfe2] sm:grid lg:mt-6"
            aria-label="Project highlights"
          >
            <div className="flex flex-col pr-3 pt-3">
              <strong className="text-[13px] text-[#24272c]">North Bengaluru</strong>
              <span className="mt-1 text-[11px] text-[#777c83]">Connected location</span>
            </div>
            <div className="flex flex-col border-l border-[#dedfe2] px-4 pt-3">
              <strong className="text-[13px] text-[#24272c]">Multiple Projects</strong>
              <span className="mt-1 text-[11px] text-[#777c83]">Nikoo Homes residences</span>
            </div>
            <div className="flex flex-col border-l border-[#dedfe2] px-4 pt-3">
              <strong className="text-[13px] text-[#24272c]">Project Enquiry</strong>
              <span className="mt-1 text-[11px] text-[#777c83]">Personal assistance</span>
            </div>
          </div>
        </div>

        <figure className="relative h-[190px] overflow-hidden rounded-sm rounded-tr-[48px] bg-[#dfe3df] shadow-[0_30px_55px_rgba(54,65,64,0.16)] sm:h-[260px] lg:h-[min(430px,calc(100vh-250px))]">
          <Image
            className="object-cover object-center"
            src="/banner1.webp"
            alt="Nikoo Homes residential towers and entrance at Bhartiya City"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            priority
          />
          <figcaption className="absolute bottom-4 right-4 z-10 flex min-w-[172px] flex-col bg-white/95 px-4 py-3 shadow-[0_12px_24px_rgba(54,65,64,0.12)]">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#777c83]">
              Welcome to
            </span>
            <strong className="mt-1 text-[15px] text-[#25282d]">NIKOO HOMES</strong>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
