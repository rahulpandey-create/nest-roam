import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import manalip from "../../assets/manalip.webp";
import { featuredDestinations } from "../../data/destinations";

const homepageFeaturedDestinations = [
  ...featuredDestinations.filter((destination) => destination.slug !== "jammu-kashmir").slice(0, 3),
  ...featuredDestinations.filter((destination) => destination.slug === "jammu-kashmir"),
  ...featuredDestinations.filter((destination) => destination.status === "coming-soon").slice(0, 3),
];

const TrendingDestinations = ({ asPage = false }) => {
  const { pathname } = useLocation();

  return (
    <>
      {/* Destinations Page Hero - Only visible on the Destinations page */}
      {asPage && (
        <section className="relative min-h-[350px] md:min-h-[550px] flex items-center justify-center overflow-hidden mt-[0px] md:mt-[-150px]">
          <img
            src={manalip}
            alt="Himalayan mountain landscape"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#101d32]/65"></div>

          <div className="relative z-10 text-center px-5 max-w-[900px] mx-auto">
            <p className="text-[20px] font-light mb-3 md:mb-1 text-white mt-4 md:mt-20">
              Explore With Nestroam
            </p>

            <h1 className="fontsylegilda leading-12.5 sm:leading-normal text-white">
              Explore Our Destinations
            </h1>

            <p className="mt-3 md:mt-1 max-w-xl mx-auto text-[16px] font-light leading-relaxed text-white/90 text-center">
              Discover beautiful destinations across Himachal Pradesh and
              Jammu &amp; Kashmir, with exciting experiences and memorable journeys.
            </p>
          </div>
        </section>
      )}

      {/* Destinations Section */}
      <section
        id="destinations"
        className="w-full bg-white py-9 md:py-20 lg:py-12 scroll-mt-24"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-4 xl:px-4">
          {/* Section Heading */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-6 mb-12">
            {/* Heading - 7 Columns */}
            <div className="md:col-span-7">
              <span className="inline-flex items-center justify-center bg-[#8fc31f] text-[#1d2d50] text-[14px] font-semibold px-8 py-2 rounded-full mb-4 md:mb-6">
                Discover Your Next Escape
              </span>

              {asPage ? (
                <h1
                  className="text-[32px] sm:text-[36px] md:text-[36px] leading-tight font-bold text-[#1d2d50]"
                  style={{ fontFamily: "Google Sans, sans-serif" }}
                >
                  Explore Our Destinations
                </h1>
              ) : (
                <h2 className="text-[36px] sm:text-[36px] md:text-[36px] leading-tight font-bold text-[#1d2d50]">
                  Trending Destinations
                </h2>
              )}
            </div>

            {/* Empty Space - 1 Column */}
            <div className="hidden md:block md:col-span-1"></div>

            {/* Description - 4 Columns */}
            <div className="md:col-span-4 max-w-[640px] lg:pt-1">
              <p className="text-[16px] md:text-[16px] leading-[1.55] text-[#414141] font-normal">
                Discover Himalayan destinations across Himachal Pradesh and
                Jammu &amp; Kashmir, with scenic valleys and memorable local experiences.
              </p>

              {pathname !== "/destinations" && (
                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-3 mt-3.5 md:mt-6 text-[16px] md:text-[16px] font-semibold text-[#1d2d50] group"
                >
                  Explore More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#8fc31f] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              )}
            </div>
          </div>

          {/* Destination Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {(asPage ? featuredDestinations : homepageFeaturedDestinations).map((destination) => (
              <div key={destination.slug} className="relative">
                <Link
                  to={destination.link}
                  className="relative group h-[420px] md:h-[460px] overflow-hidden rounded-[28px] block"
                >
                {/* Background Image */}
                {destination.image ? (
                  <img
                    src={destination.image}
                    alt={destination.name}
                    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = manalip; }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(143,195,31,0.38),transparent_42%),linear-gradient(135deg,#142844,#36556a)] transition-transform duration-700 ease-out group-hover:scale-110" />
                )}

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Destination Content */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 pb-10 text-white pr-16">
                  {destination.status === "coming-soon" && <span className="mb-2 inline-flex rounded-full bg-[#fff3d7] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#805d1b]">Coming Soon</span>}
                  <h3 className="text-[20px] md:text-[20px] font-semibold mb-1 leading-tight">
                    {destination.name}
                  </h3>

                  <p className="text-[14px] md:text-[14px] font-normal leading-snug">
                    {destination.description}
                  </p>
                </div>

                  {/* Arrow Button */}
                  <div className="absolute bottom-0 right-0 z-20 w-[72px] h-[78px] bg-white rounded-tl-[38px] flex items-center justify-center">
                    <div className="absolute -top-8 right-0 w-8 h-8 bg-transparent rounded-br-[32px] shadow-[8px_8px_0_8px_white]" />

                    <div className="absolute bottom-0 -left-8 w-8 h-8 bg-transparent rounded-br-[32px] shadow-[8px_8px_0_8px_white]" />

                    <ArrowUpRight
                      size={28}
                      strokeWidth={1.7}
                      className="text-[#1d2d50] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </Link>
                {/* {destination.slug === "jammu-kashmir" && (
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Landscape_reflection_in_Dal_Lake,_Srinagar,_Kashmir,_India.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute top-2 left-2 z-30 rounded-full bg-black/60 px-2.5 py-1 text-[9px] text-white underline underline-offset-2"
                  >
                  </a>
                )} */}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TrendingDestinations;
