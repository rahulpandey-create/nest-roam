import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../seo/Breadcrumbs";
import TravelEnquiry from "../../TravelEnquiry";
import NotFound from "../../NotFound";
import { getComingSoonPackage } from "../../../data/comingSoonDestinations";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Route,
  ShieldCheck,
} from "lucide-react";
import mountainFallback from "../../../assets/adventurebgg.webp";
import heritageFallback from "../../../assets/Theridge.webp";
import coastFallback from "../../../assets/kasolinner.webp";

const fallbackImages = {
  mountain: mountainFallback,
  heritage: heritageFallback,
  coast: coastFallback,
};

function PackageImage({ src, alt, fallback = "mountain", className = "", priority = false }) {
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

export default function ComingSoonPackage({ packageSlug }) {
  const item = getComingSoonPackage(packageSlug);
  const [activeDay, setActiveDay] = useState(0);
  if (!item) return <NotFound />;

  return (
    <main className="mt-[-75px] overflow-hidden bg-white text-[#172b3a] md:mt-[-150px]">
      {/* PACKAGE HERO */}
      <section className="relative flex min-h-[640px] items-end md:min-h-[740px]">
        <PackageImage
          src={item.heroImage}
          alt={`${item.name} landscape for the upcoming Nestroam tour`}
          fallback={item.fallbackImage}
          priority
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081c2b]/90 via-[#081c2b]/65 to-[#081c2b]/15" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-14 pt-48 md:px-10 md:pb-20 md:pt-64">
          <Breadcrumbs pagePath={`/tour-packages/${item.packageSlug}`} className="mb-6" />
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]">
            <BellRing size={15} /> Coming Soon · Not Open for Booking
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#c5ec8a]">Upcoming Nestroam Holidays package</p>
          <h1 className="fontsylegilda mt-3 max-w-[900px] text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl">
            {item.packageTitle}
          </h1>
          <p className="mt-5 max-w-[700px] text-base leading-7 text-white/90 md:text-[18px] md:leading-8">
            {item.packageSubtitle}. Our team is currently preparing the detailed route, travel dates and package inclusions.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-white/90">
            <span className="inline-flex items-center gap-2"><MapPin size={18} className="text-[#c5ec8a]" /> {item.name}</span>
            <span className="inline-flex items-center gap-2"><Route size={18} className="text-[#c5ec8a]" /> {item.packageRoute}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays size={18} className="text-[#c5ec8a]" /> Dates to be announced</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#package-enquiry" className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]">
              Register for Updates <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <Link to={item.destinationLink} className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10">
              <ArrowLeft size={17} /> Explore Destination
            </Link>
          </div>
        </div>
      </section>

      {/* STATUS STRIP */}
      <section className="relative z-20 mx-auto -mt-1 max-w-[1280px] px-5 md:-mt-10 md:px-10">
        <div className="grid overflow-hidden rounded-[22px] border border-[#e8ebee] bg-white shadow-[0_16px_45px_rgba(20,35,60,0.10)] sm:grid-cols-2 lg:grid-cols-4">
          {[
            [BellRing, "Availability", "Coming Soon"],
            [CalendarDays, "Travel dates", "To be announced"],
            [Clock3, "Duration", "Being finalised"],
            [ShieldCheck, "Booking status", "Not open yet"],
          ].map(([Icon, label, value]) => (
            <div key={label} className="flex items-center gap-3 border-b border-[#edf0f2] px-5 py-5 last:border-b-0 sm:border-r sm:px-6 lg:border-b-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]"><Icon size={20} /></span>
              <div><p className="text-xs font-semibold uppercase tracking-wide text-[#8b929c]">{label}</p><p className="mt-1 text-sm font-bold text-[#1d2d50]">{value}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="px-5 py-14 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">The journey we are planning</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">{item.packageSubtitle}</h2>
            <p className="mt-5 text-[15px] leading-8 text-[#59616c] md:text-[16px]">{item.overview}</p>
            <p className="mt-4 text-[15px] leading-8 text-[#59616c] md:text-[16px]">The package page is being shared early so you can explore the destination and register your interest. Confirmed prices, inclusions and departure dates will be published only after the plan is approved.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f7] px-4 py-2.5 text-xs font-semibold text-[#59616c]"><MapPin size={15} className="text-[#719d18]" /> {item.name}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f7] px-4 py-2.5 text-xs font-semibold text-[#59616c]"><Compass size={15} className="text-[#719d18]" /> Curated destination route</span>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-[28px] md:min-h-[470px]">
            <PackageImage src={item.introImage} alt={`${item.name} scenery`} fallback={item.fallbackImage} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081c2b]/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c5ec8a]">{item.name} · Nestroam Holidays</p>
              <h3 className="mt-2 text-2xl font-bold md:text-3xl">A journey worth looking forward to.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGE HIGHLIGHTS */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#F6F7F8] px-5 py-12 md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-[740px] text-center">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Package highlights</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">What this journey is being shaped around</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74]">These are experience themes, not a confirmed list of inclusions or guaranteed stops.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {item.packageHighlights.map((highlight, index) => (
              <article key={highlight} className="rounded-[22px] bg-white p-6 md:p-8">
                <span className="text-xs font-bold tracking-[0.18em] text-[#9aa2ac]">0{index + 1}</span>
                <span className="mt-5 grid h-12 w-12 place-items-center rounded-full bg-[#f0f5e7] text-[#719d18]"><CheckCircle2 size={22} /></span>
                <h3 className="mt-5 text-xl font-bold text-[#1d2d50]">{highlight}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68717c]">This experience is part of the planning brief and will be confirmed in the final package details.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ITINERARY PREVIEW */}
      <section id="itinerary" className="scroll-mt-24 px-5 py-14 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-9 max-w-[760px]">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Route preview</span>
            <h2 className="text-[32px] font-bold leading-tight text-[#1d2d50] sm:text-[36px]">A suggested way to explore {item.name}</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#626a74]">The outline below is for destination planning only. It is not a final or bookable itinerary.</p>
          </div>
          <div className="overflow-hidden rounded-[26px] border border-[#e5e8eb] bg-white shadow-[0_12px_36px_rgba(20,35,60,0.05)]">
            <div className="flex flex-col justify-between gap-3 bg-[#1d2d50] px-6 py-5 text-white sm:flex-row sm:items-center md:px-8">
              <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c5ec8a]">{item.name} route concept</p><h3 className="mt-1 text-xl font-bold">{item.packageRoute}</h3></div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85"><Clock3 size={14} /> {item.packageDuration}</span>
            </div>
            <div className="divide-y divide-[#edf0f2]">
              {item.itinerary.map((day, index) => (
                <div key={day.day}>
                  <button type="button" onClick={() => setActiveDay(activeDay === index ? -1 : index)} aria-expanded={activeDay === index} className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-8 md:py-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f0f5e7] text-sm font-bold text-[#719d18]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1"><span className="block text-[11px] font-bold tracking-[0.14em] text-[#8b929c]">{day.day}</span><span className="mt-1 block text-base font-bold text-[#1d2d50] md:text-lg">{day.title}</span><span className="mt-1 block text-xs font-medium text-[#719d18]">{day.places}</span></span>
                    <ChevronDown size={20} className={`shrink-0 text-[#719d18] transition-transform ${activeDay === index ? "rotate-180" : ""}`} />
                  </button>
                  {activeDay === index && <p className="border-t border-[#edf0f2] bg-[#fafbfc] px-5 py-5 pl-[5.5rem] text-sm leading-7 text-[#626a74] md:px-8 md:pl-[6.5rem]">{day.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT */}
      <section className="mx-4 mb-5 rounded-[28px] bg-[#1d2d50] px-5 py-12 text-white md:mx-5 md:rounded-[40px] md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="mb-4 inline-flex rounded-full bg-[#8fc31f] px-7 py-2 text-[13px] font-semibold text-[#1d2d50]">Booking status</span>
            <h2 className="text-[32px] font-bold leading-tight text-white sm:text-[36px]">This package is not open for booking yet.</h2>
            <p className="mt-5 max-w-[720px] text-[15px] leading-8 text-white/75 md:text-[16px]">We are sharing an early preview while the route and operating details are being finalised. There is no live price, departure date or booking inventory on this page. Register your interest and the team can contact you when the package is ready.</p>
          </div>
          <div className="rounded-[24px] border border-white/15 bg-white/[0.06] p-6 md:p-8 lg:col-span-5">
            <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#fff3d7] text-[#805d1b]"><BellRing size={22} /></span><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c5ec8a]">Current status</p><p className="mt-1 text-xl font-bold text-white">Coming Soon</p></div></div>
            <ul className="mt-7 space-y-3 text-sm text-white/80">
              {["No online booking or payment", "Dates and package pricing not published", "Route and inclusions subject to confirmation"].map((line) => <li key={line} className="flex items-start gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#c5ec8a]" /> {line}</li>)}
            </ul>
            <a href="#package-enquiry" className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]">Register Your Interest <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="package-enquiry" className="scroll-mt-24">
        <TravelEnquiry defaultDestination={item.name} />
      </section>
    </main>
  );
}
