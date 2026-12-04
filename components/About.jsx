import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#f7f7f7] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto h-[360px] w-full max-w-[620px] overflow-hidden rounded-[4px_56px_4px_4px] bg-[#dde1dc] sm:h-[440px]">
          <Image
            src="/banner3.webp"
            alt="Bhartiya City residential neighbourhood in North Bangalore"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 max-w-[270px] border-l-4 border-white bg-[#1f2426]/90 px-5 py-4 text-white shadow-[0_16px_40px_rgba(34,36,38,0.18)] sm:bottom-7 sm:left-7">
            <strong className="block text-[20px] leading-tight font-bold text-white sm:text-[24px]">
              Nikoo Homes
            </strong>
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Bhartiya City
            </span>
          </div>
        </div>

        <div className="max-w-[610px]">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-[#b72a35]">
            About the project
          </p>
          <h2
            id="about-heading"
            className="text-3xl leading-tight font-bold tracking-[-1px] text-[#202328] sm:text-[40px]"
          >
            Live in a well-connected North Bangalore address
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#62676d] sm:text-base">
            Nikoo Homes at Bhartiya City brings residences, shared spaces and
            everyday conveniences together in the growing Bagalur corridor.
            Explore thoughtfully planned apartments across multiple Nikoo
            Homes projects and choose a configuration that suits your needs.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#62676d] sm:text-base">
            From studio and 1 BHK homes to larger family residences, the
            projects offer opportunities for buyers seeking a modern
            Bangalore address with access to city infrastructure.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border-l-2 border-[#b72a35] pl-4">
              <strong className="block text-lg text-[#25282d]">North Bangalore</strong>
              <span className="mt-1 block text-xs text-[#777c83]">Prime growth corridor</span>
            </div>
            <div className="border-l-2 border-[#b72a35] pl-4">
              <strong className="block text-lg text-[#25282d]">Multiple Homes</strong>
              <span className="mt-1 block text-xs text-[#777c83]">Flexible configurations</span>
            </div>
            <div className="border-l-2 border-[#b72a35] pl-4">
              <strong className="block text-lg text-[#25282d]">Expert Guidance</strong>
              <span className="mt-1 block text-xs text-[#777c83]">Project enquiry support</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              style={{ color: "#ffffff" }}
              className="flex min-h-12 min-w-[150px] items-center justify-center bg-[#c72f37] px-5 text-sm font-bold !text-white transition-colors hover:bg-[#9e202b]"
            >
              About Bhartiya City →
            </Link>
            <Link
              href="/contact"
              className="flex min-h-12 min-w-[150px] items-center justify-center border border-[#c72f37] px-5 text-sm font-bold text-[#25282d] transition-colors"
              style={{ color: "#c72f37" }}
            >
              Request Project Details
            </Link>
            
          </div>
        </div>
      </div>
    </section>
  );
}
