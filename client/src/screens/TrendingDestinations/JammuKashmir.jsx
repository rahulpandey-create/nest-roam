import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../seo/Breadcrumbs";
import SectionScrollButton from "../components/SectionScrollButton";
import TravelEnquiry from "../TravelEnquiry";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Camera,
  CheckCircle2,
  ChevronDown,
  Compass,
  Leaf,
  MapPin,
  Mountain,
  Waves,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { landscape_dal_lake } from "../../data/destinations";
import fallbackMountain from "../../assets/adventurebgg.webp";

const attractionImages = {
  srinagar: landscape_dal_lake,
  gulmarg: "https://www.safarx.in/package-gulmarg.jpg",
  pahalgam: "https://images.squarespace-cdn.com/content/v1/5ab61c67ec4eb7ab7a2f40f2/1533433978316-TGA7CT02G8H3QSJECK5T/lidder-pahalgam",
  sonamarg: "https://roameoo.com/wp-content/uploads/2025/03/guide-to-sonmarg-by-roameoo-travels.jpg",
};

const highlights = [
  {
    name: "Srinagar",
    category: "Lakeside & heritage",
    description: "Take in the atmosphere around Dal Lake, traditional houseboats and the city's historic gardens.",
    places: "Dal Lake · Mughal Gardens",
    image: attractionImages.srinagar,
  },
  {
    name: "Gulmarg",
    category: "Mountain & meadow",
    description: "A mountain escape known for open meadows, sweeping views and seasonal snow experiences.",
    places: "Gulmarg Gondola · Alpine meadows",
    image: attractionImages.gulmarg,
  },
  {
    name: "Pahalgam",
    category: "Valley & nature",
    description: "Explore a peaceful valley setting with riverside landscapes, green slopes and nature trails.",
    places: "Lidder Valley · Betaab Valley",
    image: attractionImages.pahalgam,
  },
  {
    name: "Sonamarg",
    category: "Scenic mountain escape",
    description: "Discover wide-open meadows, mountain backdrops and beautiful high-altitude surroundings.",
    places: "Sindh Valley · Thajiwas area",
    image: attractionImages.sonamarg,
  },
];

const experiences = [
  { title: "Lakeside moments", description: "Slow down by the water and experience the charm of Srinagar's lakeside setting.", icon: Waves },
  { title: "Mountain scenery", description: "Take in changing Himalayan landscapes, from green valleys to snow-dusted peaks.", icon: Mountain },
  { title: "Meadows & nature", description: "Spend time in open landscapes and quiet surroundings across the region.", icon: Leaf },
  { title: "Local culture", description: "Discover Kashmiri crafts, gardens, markets and traditional food experiences.", icon: Camera },
];

const itinerary = [
  { day: "DAY 01", title: "Arrive in Srinagar", places: "Dal Lake · Mughal Gardens · Old City", description: "Arrive in Srinagar, settle into your stay and enjoy a relaxed introduction to the lakeside setting and local heritage." },
  { day: "DAY 02", title: "Meadows & Mountain Views", places: "Gulmarg · Gondola area · Scenic viewpoints", description: "Explore Gulmarg's mountain surroundings and meadow landscapes. Activities and gondola access depend on weather and local operations." },
  { day: "DAY 03", title: "Valley Landscapes & Departure", places: "Pahalgam or Sonamarg · Return route", description: "Enjoy a scenic valley excursion, subject to the final route and road conditions, before beginning the return journey." },
];

const seasons = [
  ["Spring", "March – May", "Gardens come alive and the valley begins to turn green."],
  ["Summer", "June – August", "A popular period for meadow landscapes and mountain excursions."],
  ["Autumn", "September – November", "Clearer days and changing colours across the valley."],
  ["Winter", "December – February", "Snow transforms the landscape; travel plans need weather flexibility."],
];

const faqs = [
  ["What is the best time to visit Jammu & Kashmir?", "Spring through autumn is suitable for many valley and sightseeing trips. Winter offers snow experiences in selected areas, but weather and road conditions can affect travel."],
  ["How many days are ideal for a Kashmir trip?", "A 5–7 day trip can allow time for Srinagar and selected excursions to Gulmarg, Pahalgam or Sonamarg. The final duration depends on the chosen route."],
  ["Is the Nestroam Jammu & Kashmir package open for booking?", "No. The package is currently marked Coming Soon. Travel dates, inclusions and pricing will be announced after the itinerary is finalised."],
  ["Can I register my interest now?", "Yes. Use the enquiry form on this page and mention your preferred travel window and places. The team can contact you when the package is ready."],
];

function KashmirImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed ? fallbackMountain : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function JammuKashmir() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="mt-[-75px] overflow-hidden bg-white text-[#172b3a] md:mt-[-150px]">
      {/* HERO */}
      <section className="relative flex h-[88vh] min-h-[680px] max-h-[900px] items-center">
        <KashmirImage
          src={landscape_dal_lake}
          alt="Dal Lake in Srinagar with the Himalayan mountains beyond"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081c2b]/90 via-[#081c2b]/65 to-[#081c2b]/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-32 md:px-10 md:pt-40">
          <div className="max-w-[760px]">
            <Breadcrumbs pagePath="/destinations/jammu-kashmir" className="mb-5" />
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]"><BellRing size={15} /> Tour package coming soon</span>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#c5ec8a] md:text-[15px]">A Himalayan escape</p>
            <h1 className="fontsylegilda text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">Discover Jammu &amp; Kashmir</h1>
            <p className="mt-5 max-w-[650px] text-base leading-7 text-white/90 md:text-[18px] md:leading-8">
              From the lakeside charm of Srinagar to the open meadows of Gulmarg, Pahalgam and Sonamarg, explore a region filled with memorable mountain landscapes and local experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SectionScrollButton targetId="places-to-explore" className="group inline-flex min-h-[54px] items-center gap-5 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]">
                Explore Destination <ArrowRight size={19} className="text-[#719d18] transition-transform group-hover:translate-x-1" />
              </SectionScrollButton>
              <SectionScrollButton targetId="kashmir-enquiry" className="inline-flex min-h-[54px] items-center rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-white hover:text-[#172b3a]">Plan Your Trip</SectionScrollButton>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-9 gap-y-5 border-t border-white/25 pt-6 text-white md:mt-14">
              <div><p className="text-xl font-bold md:text-2xl">Srinagar</p><p className="mt-1 text-xs text-white/70 md:text-sm">Gateway to the valley</p></div>
              <div><p className="text-xl font-bold md:text-2xl">4 Seasons</p><p className="mt-1 text-xs text-white/70 md:text-sm">Changing landscapes</p></div>
              <div><p className="text-xl font-bold md:text-2xl">5–7 Days</p><p className="mt-1 text-xs text-white/70 md:text-sm">Suggested first visit</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + PHOTO GRID */}
      <section className="px-5 py-12 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">The beauty of the Himalayas</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">A journey through lakes, valleys and mountain views</h2>
            <p className="mt-5 text-[15px] leading-8 text-[#555b64] md:text-[16px]">
              Jammu &amp; Kashmir brings together contrasting landscapes and experiences. Spend time around Srinagar's lakes and gardens, take in the mountain setting of Gulmarg, or explore the quieter valley surroundings of Pahalgam and Sonamarg.
            </p>
            <p className="mt-4 text-[15px] leading-8 text-[#555b64] md:text-[16px]">
              Nestroam Holidays Pvt Ltd is preparing its first Jammu &amp; Kashmir tour package. The itinerary, travel dates and pricing will be shared once the package is ready.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#e5e8eb] pt-6">
              <div><p className="text-lg font-bold text-[#1d2d50] md:text-2xl">Lakes</p><p className="mt-1 text-xs text-[#7a828d]">Dal &amp; Nigeen</p></div>
              <div><p className="text-lg font-bold text-[#1d2d50] md:text-2xl">Valleys</p><p className="mt-1 text-xs text-[#7a828d]">Meadows &amp; rivers</p></div>
              <div><p className="text-lg font-bold text-[#1d2d50] md:text-2xl">Peaks</p><p className="mt-1 text-xs text-[#7a828d]">Himalayan views</p></div>
            </div>
          </div>
          <div className="grid min-h-[360px] grid-cols-5 grid-rows-2 gap-3 md:min-h-[440px]">
            <div className="col-span-3 row-span-2 overflow-hidden rounded-[26px]"><KashmirImage src={landscape_dal_lake} alt="Dal Lake and its surrounding mountain landscape" className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
            <div className="col-span-2 overflow-hidden rounded-[26px]"><KashmirImage src={attractionImages.gulmarg} alt="Green meadow and gondola scenery in Gulmarg" className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
            <div className="col-span-2 overflow-hidden rounded-[26px]"><KashmirImage src={attractionImages.pahalgam} alt="Lidder river valley landscape near Pahalgam" className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Discover the region</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">More than just a mountain getaway</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74] md:text-[16px]">From still lakes to open meadows, find the experiences that make a Kashmir journey memorable.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;
              return <article key={experience.title} className="min-h-[210px] rounded-[24px] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:p-7">
                <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[0.16em] text-[#a0a6ad]">0{index + 1}</span><span className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]"><Icon size={23} strokeWidth={1.8} /></span></div>
                <h3 className="mt-7 text-[20px] font-bold text-[#1d2d50]">{experience.title}</h3>
                <p className="mt-3 text-[14px] leading-7 text-[#626a74]">{experience.description}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      {/* PHOTO CAROUSEL */}
      <section id="places-to-explore" className="scroll-mt-24 px-5 py-12 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div className="max-w-[720px]"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Places to explore</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">The highlights of Jammu &amp; Kashmir</h2><p className="mt-4 text-[15px] leading-7 text-[#626a74] md:text-[16px]">Each stop offers a different perspective on the region, from lakeside city experiences to wide-open mountain landscapes.</p></div>
            <p className="max-w-[330px] text-sm leading-6 text-[#7b838d]">Excursion availability and travel time can change with season, weather and road conditions.</p>
          </div>
          <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} spaceBetween={20} slidesPerView={1.08} breakpoints={{ 640: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3.2 } }} className="!pb-12">
            {highlights.map((place, index) => <SwiperSlide key={place.name}>
              <article className="group h-full overflow-hidden rounded-[26px] border border-[#edf0f2] bg-white shadow-[0_8px_28px_rgba(20,35,60,0.05)]">
                <div className="relative h-[245px] overflow-hidden md:h-[275px]"><KashmirImage src={place.image} alt={`${place.name} in Jammu and Kashmir`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d2d50]">{place.category}</span><span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#8fc31f] text-[#1d2d50]"><MapPin size={18} /></span></div>
                <div className="p-6 md:p-7"><span className="text-xs font-bold tracking-[0.15em] text-[#a1a7ae]">0{index + 1} / 04</span><h3 className="mt-3 text-[23px] font-bold text-[#1d2d50]">{place.name}</h3><p className="mt-3 min-h-[76px] text-[14px] leading-7 text-[#626a74]">{place.description}</p><p className="mt-5 border-t border-[#e8ebee] pt-4 text-xs font-semibold text-[#748092]">{place.places}</p></div>
              </article>
            </SwiperSlide>)}
          </Swiper>
        </div>
      </section>

      {/* PACKAGE CARD */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5"><span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]"><BellRing size={15} /> Coming Soon</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Your Jammu &amp; Kashmir journey is taking shape.</h2><p className="mt-5 text-[15px] leading-8 text-[#626a74]">Nestroam is preparing the route, stays and travel details. The package is visible for discovery only; booking and payment are not open yet.</p><Link to="/tour-packages/jammu-kashmir" className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#1d2d50] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#719d18]">View Coming Soon Package <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></Link></div>
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_18px_45px_rgba(20,35,60,0.08)] lg:col-span-7"><div className="relative h-[250px] md:h-[320px]"><KashmirImage src={landscape_dal_lake} alt="Dal Lake, Srinagar" className="h-full w-full object-cover" /><span className="absolute left-5 top-5 rounded-full bg-[#fff3d7] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#805d1b]">Coming Soon</span><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081c2b]/90 to-transparent p-6 pt-16 text-white md:p-8 md:pt-20"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c5ec8a]">Upcoming Nestroam journey</p><h3 className="mt-2 text-2xl font-bold md:text-3xl">Jammu &amp; Kashmir Escape</h3><p className="mt-2 text-sm text-white/80">Srinagar · Gulmarg · Pahalgam · Sonamarg</p></div></div><div className="grid gap-4 p-6 sm:grid-cols-3 md:p-8"><div className="flex items-start gap-2 text-sm leading-6 text-[#59616c]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#719d18]" /> Valley and lakeside stays</div><div className="flex items-start gap-2 text-sm leading-6 text-[#59616c]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#719d18]" /> Mountain and meadow excursions</div><div className="flex items-start gap-2 text-sm leading-6 text-[#59616c]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#719d18]" /> Local experiences</div></div><div className="flex flex-col gap-3 border-t border-[#edf0f2] px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8"><span className="text-sm text-[#7a828d]">Dates and pricing will be announced after confirmation.</span><span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2.5 text-xs font-bold text-[#805d1b]">Not open for booking</span></div></div>
        </div>
      </section>

      {/* ITINERARY */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#1d2d50] px-5 py-12 text-white md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]"><div className="max-w-[760px]"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">A first look at the route</span><h2 className="text-[32px] font-bold leading-tight text-white sm:text-[36px]">A suggested Kashmir escape</h2><p className="mt-4 text-[15px] leading-7 text-white/75 md:text-[16px]">This is an illustrative route only. The final itinerary may change with operating conditions, season and local access.</p></div><div className="mt-10 grid gap-4 lg:grid-cols-3">{itinerary.map((day, index) => <article key={day.day} className="rounded-[22px] border border-white/10 bg-white/[0.06] p-6 md:p-7"><div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[0.18em] text-[#c5ec8a]">{day.day}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[#c5ec8a]">{index + 1}</span></div><h3 className="mt-7 text-[21px] font-bold text-white">{day.title}</h3><p className="mt-2 text-xs font-semibold text-[#c5ec8a]">{day.places}</p><p className="mt-4 text-sm leading-7 text-white/70">{day.description}</p></article>)}</div></div>
      </section>

      {/* SEASONS */}
      <section className="border-b border-[#e2e5e8] px-5 py-12 md:px-10 md:py-20"><div className="mx-auto max-w-[1280px]"><div className="mb-9 max-w-[720px]"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Plan around the season</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Every season has its own beauty.</h2><p className="mt-4 text-[15px] leading-7 text-[#626a74]">Conditions vary between Srinagar, the meadows and higher mountain routes. Check local advisories before travel.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{seasons.map(([season, months, note], index) => <article key={season} className="rounded-[22px] border border-[#e7eaed] p-6"><div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.14em] text-[#89929d]">Season 0{index + 1}</span><Compass size={19} className="text-[#8fc31f]" /></div><h3 className="mt-5 text-xl font-bold text-[#1d2d50]">{season}</h3><p className="mt-1 text-sm font-semibold text-[#719d18]">{months}</p><p className="mt-4 text-sm leading-7 text-[#626a74]">{note}</p></article>)}</div></div></section>

      {/* GALLERY */}
      <section className="px-5 py-12 md:px-10 md:py-20"><div className="mx-auto max-w-[1280px]"><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">A glimpse of the valley</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Kashmir in pictures</h2></div><p className="max-w-[360px] text-sm leading-6 text-[#7a828d]">A visual introduction to Srinagar, Gulmarg, Pahalgam and Sonamarg.</p></div><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[{image:landscape_dal_lake,title:"Dal Lake, Srinagar"},{image:attractionImages.gulmarg,title:"Gulmarg meadows"},{image:attractionImages.pahalgam,title:"Pahalgam valley"},{image:attractionImages.sonamarg,title:"Sonamarg landscape"}].map((item,index)=><div key={item.title} className={`${index===0?"col-span-2 row-span-2 h-[330px] md:h-[440px]":"h-[158px] md:h-[214px]"} group relative overflow-hidden rounded-[22px]`}><KashmirImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#081c2b]/70 via-transparent to-transparent"/><p className="absolute bottom-4 left-4 text-sm font-semibold text-white md:bottom-5 md:left-5">{item.title}</p></div>)}</div></div></section>

      {/* FAQ */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20"><div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-12 lg:gap-16"><div className="lg:col-span-4"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Need to know</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">Frequently asked questions</h2><p className="mt-4 text-[15px] leading-7 text-[#626a74]">A few helpful details about planning a trip to Jammu &amp; Kashmir.</p></div><div className="space-y-3 lg:col-span-8">{faqs.map(([question,answer],index)=><div key={question} className="overflow-hidden rounded-[18px] border border-[#e4e7ea] bg-white"><button type="button" onClick={()=>setActiveFaq(activeFaq===index?-1:index)} aria-expanded={activeFaq===index} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-semibold text-[#1d2d50] md:px-7">{question}<ChevronDown size={19} className={`shrink-0 text-[#719d18] transition-transform ${activeFaq===index?"rotate-180":""}`}/></button>{activeFaq===index&&<p className="border-t border-[#edf0f2] px-5 py-5 text-sm leading-7 text-[#626a74] md:px-7">{answer}</p>}</div>)}</div></div></section>

      <section id="kashmir-enquiry" className="scroll-mt-24"><TravelEnquiry defaultDestination="Jammu & Kashmir" /></section>
    </main>
  );
}
