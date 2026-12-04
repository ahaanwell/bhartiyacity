import {
  Activity,
  Baby,
  BatteryCharging,
  Building2,
  Cctv,
  Clapperboard,
  Dumbbell,
  Footprints,
  Gamepad2,
  Music,
  PersonStanding,
  Theater,
  Trophy,
  Video,
  Waves,
} from "lucide-react";

const amenities = [
  { name: "Gymnasium", Icon: Dumbbell },
  { name: "Swimming Pool", Icon: Waves },
  { name: "Yoga Pavilion", Icon: PersonStanding },
  { name: "Video Door Phone", Icon: Video },
  { name: "Kids Activity Zone", Icon: Baby },
  { name: "Mini Theater", Icon: Clapperboard },
  { name: "Aerobics Room", Icon: Activity },
  { name: "Indoor Games Room", Icon: Gamepad2 },
  { name: "Club House", Icon: Building2 },
  { name: "Dance/Music", Icon: Music },
  { name: "24/7 CCTV Monitoring", Icon: Cctv },
  { name: "Jogging Track", Icon: Footprints },
  { name: "Tennis Court", Icon: Trophy },
  { name: "Amphitheatre", Icon: Theater },
  { name: "EV Charging Points", Icon: BatteryCharging },
];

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
            Amenities at Nikoo Homes 10
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Enjoy a range of wellness, recreation, entertainment and community
            amenities at Bhartiya City, Thanisandra.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {amenities.map(({ name, Icon }) => (
            <li
              className="flex min-h-20 items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-[0_4px_14px_rgba(27,39,58,0.04)]"
              key={name}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-gray-800">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
