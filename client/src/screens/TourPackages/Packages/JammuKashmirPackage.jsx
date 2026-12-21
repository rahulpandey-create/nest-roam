import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../seo/Breadcrumbs";
import TravelEnquiry from "../../TravelEnquiry";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  Mountain,
  Route,
  ShieldCheck,
} from "lucide-react";
import { landscape_dal_lake } from "../../../data/destinations";
import fallbackMountain from "../../../assets/adventurebgg.webp";

const routeImages = [
  { title: "Dal Lake, Srinagar", image: landscape_dal_lake },
  { title: "Gulmarg meadows", image: "https://www.safarx.in/package-gulmarg.jpg" },
  { title: "Pahalgam valley", image: "https://images.squarespace-cdn.com/content/v1/5ab61c67ec4eb7ab7a2f40f2/1533433978316-TGA7CT02G8H3QSJECK5T/lidder-pahalgam" },
  { title: "Sonamarg landscape", image: "https://roameoo.com/wp-content/uploads/2025/03/guide-to-sonmarg-by-roameoo-travels.jpg" },
];

const itinerary = [
  { day: "DAY 01", title: "Arrival & Srinagar", places: "Dal Lake · Mughal Gardens", description: "Arrive in Srinagar, settle into your stay and explore the lakeside setting and selected heritage gardens." },
  { day: "DAY 02", title: "Gulmarg Mountain Escape", places: "Gulmarg · Meadow viewpoints", description: "Discover the mountain meadow setting and optional local experiences, subject to weather and operating conditions." },
  { day: "DAY 03", title: "Pahalgam or Sonamarg Excursion", places: "Valley route · Scenic stops", description: "Explore one of the region's scenic valleys depending on the final route, access and road conditions." },
  { day: "DAY 04", title: "Departure from Srinagar", places: "Local shopping · Departure", description: "Enjoy a relaxed morning, complete check-out and begin the return journey." },
];

function PackageImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  return <img src={failed ? fallbackMountain : src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />;
}

export default function JammuKashmirPackage() {
  const [activeDay, setActiveDay] = useState(0);
  return (
    <main className="mt-[-75px] overflow-hidden bg-white text-[#172b3a] md:mt-[-150px]">
      {/* PACKAGE HERO */}
      <section className="relative flex min-h-[640px] items-end md:min-h-[740px]">
        <PackageImage src={landscape_dal_lake} alt="Dal Lake in Srinagar with surrounding mountain scenery" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081c2b]/90 via-[#081c2b]/65 to-[#081c2b]/15" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-48 md:px-10 md:pb-20 md:pt-64">
          <Breadcrumbs pagePath="/tour-packages/jammu-kashmir" className="mb-6" />
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]"><BellRing size={15} /> Coming Soon · Not Open for Booking</span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#c5ec8a]">Upcoming Nestroam Holidays package</p>
          <h1 className="fontsylegilda mt-3 max-w-[900px] text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl">Jammu &amp; Kashmir Escape</h1>
          <p className="mt-5 max-w-[700px] text-base leading-7 text-white/90 md:text-[18px] md:leading-8">A journey through Srinagar's lakeside charm, mountain meadows and beautiful valley landscapes. Our route, travel dates and package details are being finalised.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-white/90"><span className="inline-flex items-center gap-2"><MapPin size={18} className="text-[#c5ec8a]" /> Jammu &amp; Kashmir</span><span className="inline-flex items-center gap-2"><Route size={18} className="text-[#c5ec8a]" /> Srinagar · Gulmarg · Pahalgam / Sonamarg</span><span className="inline-flex items-center gap-2"><CalendarDays size={18} className="text-[#c5ec8a]" /> Dates to be announced</span></div>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#package-enquiry" className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]">Register for Updates <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></a><Link to="/destinations/jammu-kashmir" className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10"><ArrowLeft size={17} /> Explore Destination</Link></div>
        </div>
      </section>

      {/* STATUS STRIP */}
      <section className="relative z-20 mx-auto -mt-1 max-w-[1280px] px-5 md:-mt-10 md:px-10"><div className="grid overflow-hidden rounded-[22px] border border-[#e8ebee] bg-white shadow-[0_16px_45px_rgba(20,35,60,0.10)] sm:grid-cols-2 lg:grid-cols-4">{[[BellRing,"Availability","Coming Soon"],[CalendarDays,"Travel dates","To be announced"],[Clock3,"Duration","Being finalised"],[ShieldCheck,"Booking status","Not open yet"]].map(([Icon,label,value])=><div key={label} className="flex items-center gap-3 border-b border-[#edf0f2] px-5 py-5 last:border-b-0 sm:border-r sm:px-6 lg:border-b-0"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]"><Icon size={20}/></span><div><p className="text-xs font-semibold uppercase tracking-wide text-[#8b929c]">{label}</p><p className="mt-1 text-sm font-bold text-[#1d2d50]">{value}</p></div></div>)}</div></section>

      {/* OVERVIEW */}
      <section className="px-5 py-14 md:px-10 md:py-24"><div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-16"><div><span className="mb-5 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">The journey we are planning</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">A Himalayan escape through lakes, meadows and valleys</h2><p className="mt-5 text-[15px] leading-8 text-[#59616c] md:text-[16px]">Jammu &amp; Kashmir offers a varied travel experience: Srinagar's lakes and gardens, the wide meadows of Gulmarg and the river valleys around Pahalgam. The final route will be paced to allow time for scenic stops and local experiences.</p><p className="mt-4 text-[15px] leading-8 text-[#59616c] md:text-[16px]">This package is currently in preparation. Price, stay category, inclusions, operating dates and final route will be published only after they are confirmed.</p><div className="mt-8 flex flex-wrap gap-3"><span className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f7] px-4 py-2.5 text-xs font-semibold text-[#59616c]"><Mountain size={15} className="text-[#719d18]"/> Himalayan scenery</span><span className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f7] px-4 py-2.5 text-xs font-semibold text-[#59616c]"><MapPin size={15} className="text-[#719d18]"/> Valley excursions</span></div></div><div className="relative min-h-[360px] overflow-hidden rounded-[28px] md:min-h-[470px]"><PackageImage src={routeImages[2].image} alt="Pahalgam valley in Kashmir" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#081c2b]/75 via-transparent to-transparent"/><div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c5ec8a]">Jammu &amp; Kashmir · Nestroam Holidays</p><h3 className="mt-2 text-2xl font-bold md:text-3xl">A journey worth looking forward to.</h3></div></div></div></section>

      {/* GALLERY */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20"><div className="mx-auto max-w-[1280px]"><div className="mb-8 max-w-[760px]"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Destination preview</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">A glimpse of the Kashmir route</h2><p className="mt-4 text-[15px] leading-7 text-[#626a74]">A visual introduction to the places being considered for the tour.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{routeImages.map((item,index)=><article key={item.title} className="group overflow-hidden rounded-[22px] bg-white shadow-[0_8px_28px_rgba(20,35,60,0.05)]"><div className="h-[210px] overflow-hidden"><PackageImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></div><div className="p-5"><span className="text-xs font-bold tracking-[0.14em] text-[#a1a7ae]">0{index+1}</span><h3 className="mt-2 text-lg font-bold text-[#1d2d50]">{item.title}</h3></div></article>)}</div></div></section>

      {/* ITINERARY PREVIEW */}
      <section id="itinerary" className="scroll-mt-24 px-5 py-14 md:px-10 md:py-24"><div className="mx-auto max-w-[1120px]"><div className="mb-9 max-w-[760px]"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Route preview</span><h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">A suggested 4-day Kashmir escape</h2><p className="mt-4 text-[15px] leading-7 text-[#626a74]">This is a preliminary route outline, not the final tour itinerary. Stops and timings may change with road, weather and access conditions.</p></div><div className="overflow-hidden rounded-[26px] border border-[#e5e8eb] bg-white shadow-[0_12px_36px_rgba(20,35,60,0.05)]"><div className="flex flex-col justify-between gap-3 bg-[#1d2d50] px-6 py-5 text-white sm:flex-row sm:items-center md:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c5ec8a]">Route concept</p><h3 className="mt-1 text-xl font-bold">Srinagar · Gulmarg · Pahalgam / Sonamarg</h3></div><span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85"><Clock3 size={14}/> Final duration to be confirmed</span></div><div className="divide-y divide-[#edf0f2]">{itinerary.map((day,index)=><div key={day.day}><button type="button" onClick={()=>setActiveDay(activeDay===index?-1:index)} aria-expanded={activeDay===index} className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-8 md:py-6"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f0f5e7] text-sm font-bold text-[#719d18]">{String(index+1).padStart(2,"0")}</span><span className="min-w-0 flex-1"><span className="block text-[11px] font-bold tracking-[0.14em] text-[#8b929c]">{day.day}</span><span className="mt-1 block text-base font-bold text-[#1d2d50] md:text-lg">{day.title}</span><span className="mt-1 block text-xs font-medium text-[#719d18]">{day.places}</span></span><ChevronDown size={20} className={`shrink-0 text-[#719d18] transition-transform ${activeDay===index?"rotate-180":""}`}/></button>{activeDay===index&&<p className="border-t border-[#edf0f2] bg-[#fafbfc] px-5 py-5 pl-[5.5rem] text-sm leading-7 text-[#626a74] md:px-8 md:pl-[6.5rem]">{day.description}</p>}</div>)}</div></div></div></section>

      {/* STATUS */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#1d2d50] px-5 py-12 text-white md:mx-5 md:rounded-[40px] md:px-10 md:py-20"><div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-12 lg:items-center"><div className="lg:col-span-7"><span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Booking status</span><h2 className="text-[32px] font-bold leading-tight text-white sm:text-[36px]">This package is not open for booking yet.</h2><p className="mt-5 max-w-[720px] text-[15px] leading-8 text-white/75 md:text-[16px]">We are sharing an early preview while the route and operating details are being finalised. There is no live price, departure date or booking inventory on this page. Register your interest and the team can contact you when the package is ready.</p></div><div className="rounded-[24px] border border-white/15 bg-white/[0.06] p-6 md:p-8 lg:col-span-5"><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#fff3d7] text-[#805d1b]"><BellRing size={22}/></span><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c5ec8a]">Current status</p><p className="mt-1 text-xl font-bold text-white">Coming Soon</p></div></div><ul className="mt-7 space-y-3 text-sm text-white/80">{["No online booking or payment","Dates and package pricing not published","Route and inclusions subject to confirmation"].map((line)=><li key={line} className="flex items-start gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#c5ec8a]"/>{line}</li>)}</ul><a href="#package-enquiry" className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]">Register Your Interest <ArrowRight size={18}/></a></div></div></section>

      <section id="package-enquiry" className="scroll-mt-24"><TravelEnquiry defaultDestination="Jammu & Kashmir"/></section>
    </main>
  );
}
