import Image from "next/image";

const galleryImages = [
  {
    src: "/banner1.webp",
    title: "Nikoo Homes 9 project image",
    alt: "Nikoo Homes 9 project image",
  },
];

export default function ProjectGallery() {
  return (
    <section
      aria-labelledby="project-gallery-title"
      className="scroll-mt-20 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="gallery"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Project gallery
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-gallery-title"
          >
            Nikoo Homes 9 images
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            View the available Nikoo Homes 9 project image.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <a
              aria-label={`View full-size image: ${image.title}`}
              className="group relative block aspect-[1.55] overflow-hidden rounded-xl bg-gray-200 shadow-[0_8px_24px_rgba(27,39,58,0.08)]"
              href={image.src}
              key={image.src}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt={image.alt}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                src={image.src}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pb-4 pt-12"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
                  Project image
                </span>
                <span className="mt-1 block text-sm font-bold text-white sm:text-base">
                  {image.title}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
