import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../seo/Breadcrumbs";
import SectionScrollButton from "../components/SectionScrollButton";
import TravelEnquiry from "../TravelEnquiry";
import NotFound from "../NotFound";
import { getComingSoonDestination } from "../../data/comingSoonDestinations";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import mountainFallback from "../../assets/adventurebgg.webp";
import heritageFallback from "../../assets/Theridge.webp";
import coastFallback from "../../assets/kasolinner.webp";

const fallbackImages = {
  mountain: mountainFallback,
  heritage: heritageFallback,
  coast: coastFallback,
};

function DestinationImage({ src, alt, className = "", fallback = "mountain", priority = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed ? fallbackImages[fallback] : src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function ComingSoonDestination({ destinationSlug }) {
  const destination = getComingSoonDestination(destinationSlug);
  const [activeFaq, setActiveFaq] = useState(0);

  if (!destination) return <NotFound />;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="mt-[-75px] overflow-hidden bg-white text-[#172b3a] md:mt-[-150px]">
      {/* HERO — aligned with the Manali and Shimla destination pages */}
      <section className="relative flex h-[88vh] min-h-[680px] max-h-[900px] items-center">
        <DestinationImage
          src={destination.heroImage}
          alt={`${destination.name} scenic travel landscape`}
          fallback={destination.fallbackImage}
          priority
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081c2b]/90 via-[#081c2b]/65 to-[#081c2b]/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-32 md:px-10 md:pt-40">
          <div className="max-w-[760px]">
            <Breadcrumbs pagePath={`/destinations/${destination.slug}`} className="mb-5" />
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b] shadow-sm">
              <BellRing size={15} /> Destination coming soon
            </span>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#c5ec8a] md:text-[15px]">
              {destination.eyebrow}
            </p>
            <h1 className="fontsylegilda text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
              Discover {destination.name}
            </h1>
            <p className="mt-5 max-w-[660px] text-base leading-7 text-white/90 md:text-[18px] md:leading-8">
              {destination.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SectionScrollButton
                targetId="attractions"
                className="group inline-flex min-h-[54px] items-center justify-between gap-5 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]"
              >
                Explore Destination
                <ArrowRight size={19} className="text-[#719d18] transition-transform group-hover:translate-x-1" />
              </SectionScrollButton>
              <SectionScrollButton
                targetId="destination-enquiry"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#172b3a]"
              >
                Register Your Interest
              </SectionScrollButton>
            </div>
            <div className="mt-10 flex max-w-[740px] flex-wrap gap-x-9 gap-y-5 border-t border-white/25 pt-6 text-white md:mt-14">
              {destination.metrics.map(([value, label]) => (
                <div key={label} className="min-w-[110px]">
                  <p className="text-xl font-bold md:text-2xl">{value}</p>
                  <p className="mt-1 text-xs text-white/70 md:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden text-xs tracking-[0.3em] text-white/70 [writing-mode:vertical-rl] md:block">
          YOUR NEXT JOURNEY STARTS HERE
        </div>
      </section>

      {/* INTRODUCTION + PHOTO COLLAGE */}
      <section className="px-5 py-12 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">
              About {destination.name}
            </span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">
              {destination.tagline}
            </h2>
            <p className="mt-5 text-[15px] leading-8 text-[#555b64] md:text-[16px]">
              {destination.overview}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#e5e8eb] pt-6">
              {destination.metrics.map(([value, label]) => (
                <div key={label} className="min-w-0">
                  <p className="text-lg font-bold text-[#1d2d50] md:text-2xl">{value}</p>
                  <p className="mt-1 text-[11px] leading-5 text-[#7a828d] md:text-[13px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid min-h-[360px] grid-cols-5 grid-rows-2 gap-3 md:min-h-[440px]">
            <div className="col-span-3 row-span-2 overflow-hidden rounded-[26px]">
              <DestinationImage
                src={destination.introImage}
                alt={`${destination.name} landscape`}
                fallback={destination.fallbackImage}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="col-span-2 overflow-hidden rounded-[26px]">
              <DestinationImage
                src={destination.attractions[0].image}
                alt={destination.attractions[0].name}
                fallback={destination.fallbackImage}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="col-span-2 overflow-hidden rounded-[26px]">
              <DestinationImage
                src={destination.attractions[1].image}
                alt={destination.attractions[1].name}
                fallback={destination.fallbackImage}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">
              The Nestroam experience
            </span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">
              More than just a destination
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74] md:text-[16px]">
              A carefully paced journey through the landscapes, culture and experiences that make {destination.name} special.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destination.experiences.map((experience, index) => {
              const Icon = experience.icon;
              return (
                <article key={experience.title} className="group min-h-[220px] rounded-[24px] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.16em] text-[#a0a6ad]">0{index + 1}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18] transition group-hover:bg-[#8fc31f] group-hover:text-[#1d2d50]">
                      <Icon size={23} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="mt-7 text-[20px] font-bold text-[#1d2d50]">{experience.title}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-[#626a74]">{experience.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLACES TO EXPLORE — image-led carousel */}
      <section id="attractions" className="scroll-mt-24 px-5 py-12 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div className="max-w-[720px]">
              <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Places to discover</span>
              <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">The many faces of {destination.name}</h2>
              <p className="mt-4 text-[15px] leading-7 text-[#626a74] md:text-[16px]">
                A selection of places that may feature in our upcoming destination plans.
              </p>
            </div>
            <p className="max-w-[330px] text-sm leading-6 text-[#7b838d]">Package routes and place inclusions will be confirmed before bookings open.</p>
          </div>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1.08}
            breakpoints={{ 640: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3.2 } }}
            className="!pb-12"
          >
            {destination.attractions.map((place, index) => (
              <SwiperSlide key={place.name}>
                <article className="group h-full overflow-hidden rounded-[26px] border border-[#edf0f2] bg-white shadow-[0_8px_28px_rgba(20,35,60,0.05)]">
                  <div className="relative h-[245px] overflow-hidden md:h-[275px]">
                    <DestinationImage
                      src={place.image}
                      alt={`${place.name}, ${destination.name}`}
                      fallback={destination.fallbackImage}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d2d50]">
                      {place.category}
                    </span>
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#8fc31f] text-[#1d2d50]">
                      <MapPin size={18} />
                    </span>
                  </div>
                  <div className="p-6 md:p-7">
                    <span className="text-xs font-bold tracking-[0.15em] text-[#a1a7ae]">0{index + 1} / 0{destination.attractions.length}</span>
                    <h3 className="mt-3 text-[23px] font-bold text-[#1d2d50]">{place.name}</h3>
                    <p className="mt-3 min-h-[76px] text-[14px] leading-7 text-[#626a74]">{place.description}</p>
                    <p className="mt-5 border-t border-[#e8ebee] pt-4 text-xs font-semibold text-[#748092]">{place.meta}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* UPCOMING PACKAGE */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]"><BellRing size={15} /> Coming Soon</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Your next {destination.name} getaway is taking shape.</h2>
            <p className="mt-5 text-[15px] leading-8 text-[#626a74]">We are preparing a considered route with stays, transfers and experiences. The package is visible for discovery only; booking and payment are not open.</p>
            <Link to={`/tour-packages/${destination.slug}`} className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#1d2d50] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#719d18]">
              View upcoming package <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_18px_45px_rgba(20,35,60,0.08)] lg:col-span-7">
            <div className="relative h-[250px] md:h-[320px]">
              <DestinationImage
                src={destination.introImage}
                alt={`${destination.name} upcoming tour package preview`}
                fallback={destination.fallbackImage}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-[#fff3d7] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#805d1b]">Coming Soon</span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081c2b]/90 to-transparent p-6 pt-16 text-white md:p-8 md:pt-20">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c5ec8a]">Upcoming Nestroam journey</p>
                <h3 className="mt-2 text-2xl font-bold md:text-3xl">{destination.packageTitle}</h3>
                <p className="mt-2 text-sm text-white/80">{destination.packageRoute}</p>
              </div>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-3 md:p-8">
              {destination.packageHighlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm leading-6 text-[#59616c]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#719d18]" /> {item}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-[#edf0f2] px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
              <span className="text-sm text-[#7a828d]">Dates and pricing will be announced after final confirmation.</span>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2.5 text-xs font-bold text-[#805d1b]"><Clock3 size={14} /> Not open for booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* SUGGESTED ROUTE */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#1d2d50] px-5 py-12 text-white md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">A first look at the journey</span>
              <h2 className="text-[32px] font-bold leading-tight text-white sm:text-[36px]">A suggested {destination.name} escape</h2>
              <p className="mt-4 max-w-[760px] text-[15px] leading-7 text-white/75 md:text-[16px]">This is an illustrative route to help you understand the style of trip being planned. The final itinerary may change based on logistics and availability.</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white/80"><CalendarDays size={15} /> Final dates to be announced</span>
            </div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {destination.itinerary.map((item, index) => (
              <article key={item.day} className="rounded-[22px] border border-white/10 bg-white/[0.06] p-6 md:p-7">
                <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[0.18em] text-[#c5ec8a]">{item.day}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[#c5ec8a]">{index + 1}</span></div>
                <h3 className="mt-7 text-[21px] font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs font-semibold text-[#c5ec8a]">{item.places}</p>
                <p className="mt-4 text-sm leading-7 text-white/70">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEASONS */}
      <section className="border-b border-[#e2e5e8] px-5 py-12 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 max-w-[720px]">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Plan around the season</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Every season has its own character.</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74]">Weather can vary by region and altitude. These are broad planning pointers, not a guarantee of conditions.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {destination.seasons.map(([season, months, note], index) => (
              <article key={season} className="rounded-[22px] border border-[#e7eaed] p-6 md:p-7">
                <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.14em] text-[#89929d]">Season 0{index + 1}</span><Sparkles size={19} className="text-[#8fc31f]" /></div>
                <h3 className="mt-5 text-xl font-bold text-[#1d2d50]">{season}</h3>
                <p className="mt-1 text-sm font-semibold text-[#719d18]">{months}</p>
                <p className="mt-4 text-sm leading-7 text-[#626a74]">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-5 py-12 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">A glimpse of the destination</span>
              <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">{destination.name} in pictures</h2>
            </div>
            <p className="max-w-[360px] text-sm leading-6 text-[#7a828d]">Destination photography is illustrative and will be replaced with approved Nestroam media where required.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {destination.gallery.map((item, index) => (
              <div key={`${item.title}-${index}`} className={`${index === 0 ? "col-span-2 row-span-2 h-[330px] md:h-[440px]" : "h-[158px] md:h-[214px]"} group relative overflow-hidden rounded-[22px]`}>
                <DestinationImage src={item.image} alt={item.title} fallback={destination.fallbackImage} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081c2b]/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 text-sm font-semibold text-white md:bottom-5 md:left-5">{item.title}</p>
              </div>
            ))}
            <div className="col-span-2 flex min-h-[158px] items-center justify-between rounded-[22px] bg-[#F6F7F8] p-6 md:min-h-[214px] md:p-8">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#719d18]">Coming Soon</p><h3 className="mt-2 text-xl font-bold text-[#1d2d50]">See this destination with Nestroam.</h3><p className="mt-2 max-w-[300px] text-sm leading-6 text-[#68717c]">Register your interest for package updates.</p></div>
              <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#719d18] sm:grid"><Compass size={25} /></span>
            </div>
          </div>
          {destination.imageCredit && (
            <p className="mx-auto mt-4 max-w-[1280px] text-[11px] leading-5 text-[#7a828d]">
              {destination.imageCredit.text} · <a className="underline underline-offset-2" href={destination.imageCredit.url} target="_blank" rel="noreferrer">View licence and source</a>.
            </p>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Need to know</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Frequently asked questions</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74]">The essential information about this upcoming destination and its package availability.</p>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {destination.faqs.map(([question, answer], index) => (
              <div key={question} className="overflow-hidden rounded-[18px] border border-[#e4e7ea] bg-white">
                <button type="button" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-semibold text-[#1d2d50] md:px-7">
                  {question}
                  <ChevronDown size={19} className={`shrink-0 text-[#719d18] transition-transform ${activeFaq === index ? "rotate-180" : ""}`} />
                </button>
                {activeFaq === index && <p className="border-t border-[#edf0f2] px-5 py-5 text-sm leading-7 text-[#626a74] md:px-7">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="destination-enquiry" className="scroll-mt-24">
        <TravelEnquiry defaultDestination={destination.name} />
      </section>
    </main>
  );
}
