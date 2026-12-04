import Image from "next/image";
import Link from "next/link";
import { NIKOO_HOMES_9_PATH } from "@/lib/seo";

function LocationIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function LaunchBanner() {
  return (
    <section
      className="bg-[#f7f7f7] px-0 py-10 sm:px-6 lg:px-10"
      aria-labelledby="launch-banner-heading"
    >
      <div className="relative mx-auto min-h-[420px] max-w-[1320px] overflow-hidden sm:min-h-[360px] sm:rounded-sm lg:min-h-[380px]">
        <Image
          src="/banner1.webp"
          alt="Nikoo Homes 9 residential view at Bhartiya City"
          fill
          sizes="(max-width: 1320px) 100vw, 1320px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,15,12,0.92)_0%,rgba(20,15,12,0.82)_42%,rgba(20,15,12,0.28)_100%)]" />

        <div className="absolute inset-0 flex items-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="max-w-[620px] text-white">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-[#dfe85f]">
              New Launch Project →
            </p>
            <h2
              id="launch-banner-heading"
              className="max-w-[580px] text-[31px] leading-tight font-bold tracking-[-1.2px] sm:text-[38px] lg:text-[42px]"
            >
              Bhartiya City Nikoo Homes 9
            </h2>

            <dl className="mt-6 space-y-3">
              <div className="flex gap-3">
                <span className="mt-0.5 text-[#ff4f6a]">
                  <LocationIcon />
                </span>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#ff6a7e]">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold sm:text-[15px]">
                    KIADB, Bagalur
                  </dd>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="mt-0.5 text-[#f5bf52]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                    <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 4v16M16 4v16M3 10h18" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f5bf52]">
                    Configuration
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold sm:text-[15px]">
                    Studio, 1, 2, 3 BHK Apartments &amp; Loft
                  </dd>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="mt-0.5 text-[#f5bf52]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                    <circle cx="12" cy="13" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="m9 9 6 8M15 9l-6 8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f5bf52]">
                    Starting Price
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#dfe85f] sm:text-[15px]">
                    ₹60 Lakhs Onwards
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={NIKOO_HOMES_9_PATH}
                className="flex min-h-12 min-w-[150px] items-center justify-center border border-white px-5 text-sm font-bold transition-colors hover:bg-white hover:text-[#25282d]"
              >
                Know More →
              </Link>
              <Link
                href="/contact"
                style={{ color: "#ffffff" }}
                className="flex min-h-12 min-w-[150px] items-center justify-center bg-[#c72f37] px-5 text-sm font-bold !text-white transition-colors hover:bg-[#9e202b]"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
