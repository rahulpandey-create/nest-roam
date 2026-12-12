import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Compass,
  Leaf,
  Mountain,
  Waves,
} from "lucide-react";

import Breadcrumbs from "../../seo/Breadcrumbs";
import { jammuKashmirImage } from "../../data/destinations";
import TravelEnquiry from "../TravelEnquiry";

const highlights = [
  {
    name: "Srinagar",
    category: "Lakeside & heritage",
    description:
      "Take in the atmosphere around Dal Lake, traditional houseboats and the city's historic gardens.",
    places: "Dal Lake · Mughal Gardens",
    icon: Waves,
  },
  {
    name: "Gulmarg",
    category: "Mountain & meadow",
    description:
      "A mountain escape known for open meadows, sweeping views and seasonal snow experiences.",
    places: "Alpine scenery · Gondola views",
    icon: Mountain,
  },
  {
    name: "Pahalgam",
    category: "Valley & nature",
    description:
      "Explore a peaceful valley setting with riverside landscapes, green slopes and nature trails.",
    places: "Lidder Valley · Betaab Valley",
    icon: Leaf,
  },
  {
    name: "Sonamarg",
    category: "Scenic mountain escape",
    description:
      "Discover wide-open meadows, mountain backdrops and beautiful high-altitude surroundings.",
    places: "Sindh Valley · Thajiwas Glacier area",
    icon: Compass,
  },
];

const experiences = [
  {
    title: "Lakeside moments",
    description:
      "Slow down by the water and experience the charm of Srinagar's lakeside setting.",
    icon: Waves,
  },
  {
    title: "Mountain scenery",
    description:
      "Take in changing Himalayan landscapes, from green valleys to snow-dusted peaks.",
    icon: Mountain,
  },
  {
    title: "Meadows & nature",
    description:
      "Spend time in open landscapes and quiet surroundings across the region.",
    icon: Leaf,
  },
];

export default function JammuKashmir() {
  return (
    <main className="mt-[-75px] overflow-hidden bg-white text-[#172b3a] md:mt-[-150px]">
      {/* Destination hero */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden md:min-h-[720px]">
        <img
          src={jammuKashmirImage}
          alt="A calm Dal Lake landscape with the Himalayas reflected in the water"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101d32]/85 via-[#101d32]/60 to-[#101d32]/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-8 pt-32 md:px-10 md:pt-40">
          <Breadcrumbs pagePath="/destinations/jammu-kashmir" className="mb-7" />

          <p className="mb-3 text-[15px] font-semibold uppercase tracking-[0.2em] text-[#c5ec8a] md:text-[17px]">
            A new Himalayan escape
          </p>
          <h1 className="fontsylegilda max-w-[820px] text-white">
            Discover Jammu &amp; Kashmir
          </h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-7 text-white/90 md:text-[18px] md:leading-8">
            From the lakeside charm of Srinagar to the open meadows of Gulmarg,
            Pahalgam and Sonamarg, explore a region filled with memorable
            mountain landscapes and local experiences.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/tour-packages/jammu-kashmir"
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]"
            >
              View tour package
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <a
              href="#places-to-explore"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10"
            >
              Explore highlights
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pt-3 text-right md:px-10">
        <p className="text-[11px] leading-5 text-[#7a8491]">
          Photo by{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Landscape_reflection_in_Dal_Lake,_Srinagar,_Kashmir,_India.jpg"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-[#1d2d50]"
          >
            Kreativeart / Wikimedia Commons
          </a>{" "}
          · CC BY-SA 4.0
        </p>
      </div>

      {/* Overview */}
      <section className="px-5 py-14 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span className="mb-4 inline-flex items-center justify-center rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50] md:mb-6 md:text-[14px]">
              The beauty of the Himalayas
            </span>
            <h2 className="max-w-[720px] text-[30px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">
              A journey through lakes, valleys and mountain views
            </h2>
            <p className="mt-5 max-w-[720px] text-[16px] leading-8 text-[#555b64]">
              Jammu &amp; Kashmir brings together contrasting landscapes and
              experiences. Spend time around Srinagar's lakes and gardens, take
              in the mountain setting of Gulmarg, or explore the quieter valley
              surroundings of Pahalgam and Sonamarg.
            </p>
            <p className="mt-4 max-w-[720px] text-[16px] leading-8 text-[#555b64]">
              Nestroam Holidays is preparing its first Jammu &amp; Kashmir tour
              package. The itinerary, travel dates and pricing will be shared
              once the package is ready.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#f5f6f7] p-6 sm:p-8 md:rounded-[36px]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6f7b8a]">
                  Nestroam Holidays
                </span>
                <span className="rounded-full bg-[#fff3d7] px-4 py-2 text-xs font-bold text-[#8b641d]">
                  Coming Soon
                </span>
              </div>
              <h3 className="mt-7 text-[25px] font-bold leading-tight text-[#1d2d50] md:text-[30px]">
                Jammu &amp; Kashmir Escape
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-[#626a74]">
                Our first curated trip for the region is in preparation. Join
                the enquiry list to discuss your preferred travel plans.
              </p>
              <Link
                to="/tour-packages/jammu-kashmir"
                className="group mt-7 inline-flex items-center gap-2 font-semibold text-[#1d2d50] transition hover:text-[#719d18]"
              >
                Package updates
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Places */}
      <section
        id="places-to-explore"
        className="scroll-mt-24 rounded-[28px] bg-[#f5f6f7] px-5 py-14 md:mx-5 md:rounded-[40px] md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 grid gap-4 md:mb-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <span className="mb-4 inline-flex items-center justify-center rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50] md:mb-6 md:text-[14px]">
                Places to explore
              </span>
              <h2 className="text-[30px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">
                Discover the highlights of Jammu &amp; Kashmir
              </h2>
            </div>
            <p className="text-[15px] leading-7 text-[#555b64] md:col-span-4 md:col-start-9 md:pt-8 md:text-[16px]">
              Each stop offers a different perspective on the region, from
              lakeside city experiences to wide-open mountain landscapes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {highlights.map((place, index) => {
              const Icon = place.icon;
              return (
                <article
                  key={place.name}
                  className="group flex min-h-[275px] flex-col rounded-[24px] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8a929d]">
                      0{index + 1} · {place.category}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]">
                      <Icon size={21} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="mt-8 text-[23px] font-bold text-[#1d2d50] transition-colors group-hover:text-[#719d18]">
                    {place.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[14px] leading-7 text-[#616873]">
                    {place.description}
                  </p>
                  <p className="mt-5 border-t border-[#e7e9eb] pt-4 text-[12px] font-semibold text-[#6b7a8d]">
                    {place.places}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="px-5 py-14 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-[720px] text-center">
            <span className="mb-4 inline-flex items-center justify-center rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50] md:mb-6 md:text-[14px]">
              Make every moment count
            </span>
            <h2 className="text-[30px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">
              Find your own pace in the mountains
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#555b64] md:text-[16px]">
              Whether you prefer a relaxed break or time outdoors, the region
              offers plenty of ways to enjoy its natural setting.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:mt-14 md:grid-cols-3">
            {experiences.map((experience) => {
              const Icon = experience.icon;
              return (
                <div
                  key={experience.title}
                  className="rounded-[24px] border border-[#e6e8eb] p-6 md:p-8"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-[21px] font-bold text-[#1d2d50]">
                    {experience.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#626a74]">
                    {experience.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Package CTA */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#1d2d50] px-5 py-12 text-white md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[720px]">
            <span className="mb-4 inline-flex items-center rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50] md:mb-6 md:text-[14px]">
              Tour package update
            </span>
            <h2 className="text-[30px] font-bold leading-tight sm:text-[36px]">
              Your Jammu &amp; Kashmir journey is coming soon.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-white/80 md:text-[16px]">
              We're preparing the itinerary and package details. You can still
              send an enquiry to tell us what kind of trip you have in mind.
            </p>
          </div>
          <Link
            to="/tour-packages/jammu-kashmir"
            className="group inline-flex min-h-[54px] shrink-0 items-center gap-3 rounded-full bg-white px-7 py-3 font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]"
          >
            View coming soon package
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>

      {/* Enquiry */}
      <section id="contact" className="scroll-mt-24">
        <TravelEnquiry defaultDestination="Jammu & Kashmir" />
      </section>
    </main>
  );
}
