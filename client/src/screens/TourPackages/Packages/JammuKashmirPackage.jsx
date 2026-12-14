import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BellRing,
  CalendarDays,
  MapPin,
  Route,
} from "lucide-react";

import Breadcrumbs from "../../../seo/Breadcrumbs";
import { landscape_dal_lake } from "../../../data/destinations";
import TravelEnquiry from "../../TravelEnquiry";

export default function JammuKashmirPackage() {
  return (
    <main className="mt-[130px] overflow-hidden bg-white text-[#172b3a] md:mt-[130px] xl:mt-[-150px] lg:mt-[146px]">
      {/* Package hero */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden xl:min-h-[700px] md:min-h-[456px] ">
        <img
          src={landscape_dal_lake}
          alt="Himalayan landscape reflected in Dal Lake, Srinagar"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#101d32]/70" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-10 md:px-10 md:pt-10 xl:pt-82" lg:pt-82>
          <Breadcrumbs pagePath="/tour-packages/jammu-kashmir" className="mb-7" />
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3d7] px-5 py-2 text-[13px] font-bold text-[#805d1b]">
            <BellRing size={15} /> Coming Soon
          </span>
          <h1 className="fontsylegilda mt-2 max-w-[850px] text-white">
            Jammu &amp; Kashmir Escape
          </h1>
          <p className="mt-0 max-w-[650px] text-[16px] leading-7 text-white/90 md:text-[18px] md:leading-8">
            A new Nestroam journey is in the works. Our Jammu &amp; Kashmir
            package itinerary, travel dates and pricing will be announced soon.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#package-enquiry"
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#1d2d50] transition hover:bg-[#8fc31f]"
            >
              Enquire for updates
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <Link
              to="/destinations/jammu-kashmir"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-white/70 px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10"
            >
              <ArrowLeft size={17} /> Explore destination
            </Link>
          </div>
        </div>
       
      </section>

      {/* Package status */}
      <section className="px-5 py-14 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div className="rounded-[28px] border border-[#e6e8eb] bg-white p-6 shadow-[0_14px_45px_rgba(20,35,60,0.06)] md:rounded-[36px] md:p-10">
            <div className="flex flex-col gap-5 border-b border-[#e8eaed] pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8b929c]">
                  Package availability
                </span>
                <h2 className="mt-2 text-[26px] font-bold text-[#1d2d50] md:text-[32px]">
                  Jammu &amp; Kashmir Escape
                </h2>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-[#fff3d7] px-5 py-2.5 text-sm font-bold text-[#805d1b]">
                Coming Soon
              </span>
            </div>

            <p className="mt-7 max-w-[820px] text-[15px] leading-8 text-[#59616c] md:text-[16px]">
              We're currently preparing this tour package. To avoid sharing
              incomplete details, the itinerary, duration, inclusions and price
              are not published yet. Send an enquiry and our team can note your
              interest in a Jammu &amp; Kashmir trip.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-2xl bg-[#f5f6f7] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#719d18]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8b929c]">
                    Destination
                  </p>
                  <p className="mt-1 font-semibold text-[#1d2d50]">Jammu &amp; Kashmir</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-[#f5f6f7] p-4">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#719d18]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8b929c]">
                    Travel dates
                  </p>
                  <p className="mt-1 font-semibold text-[#1d2d50]">To be announced</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-[#f5f6f7] p-4">
                <Route className="mt-0.5 h-5 w-5 shrink-0 text-[#719d18]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8b929c]">
                    Itinerary
                  </p>
                  <p className="mt-1 font-semibold text-[#1d2d50]">In preparation</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-[#7a828d]">
                No price or booking availability is being advertised yet.
              </p>
              <a
                href="#package-enquiry"
                className="group inline-flex items-center gap-2 font-semibold text-[#1d2d50] transition hover:text-[#719d18]"
              >
                Register your interest
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="package-enquiry" className="scroll-mt-24">
        <TravelEnquiry defaultDestination="Jammu & Kashmir" />
      </section>
    </main>
  );
}
