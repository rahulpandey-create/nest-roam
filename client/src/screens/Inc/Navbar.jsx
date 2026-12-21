import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import nestroamlogo from "../../assets/nestroam-logo.png";
import whatsapp from "../../assets/whatsapp.svg";
import arrowright from "../../assets/arrowright.svg";

import TravelEnquiryForm from "../components/TravelEnquiryForm";
import { destinations } from "../../data/destinations";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDestinationOpen, setIsDestinationOpen] = useState(false);
  const [openDestinationSlug, setOpenDestinationSlug] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { pathname } = useLocation();

  const isPackagePage = /^\/tour-packages\/[^/]+\/?$/.test(pathname);
  const isBlogArticlePage = /^\/blogs\/[^/]+\/?$/.test(pathname);
  const isBlogLandingPage = pathname === "/blogs" || pathname === "/blogs/";
  const isOverlayPage =
    isPackagePage || isBlogArticlePage || isBlogLandingPage;

  const navLinkColor = "text-[#1a2a4c] xl:text-white";
  const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    if (!isBookingOpen) return;

    window.lenis?.stop();

    return () => {
      window.lenis?.start();
    };
  }, [isBookingOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDestinationOpen(false);
    setOpenDestinationSlug(null);
  };

  const handleContact = async (e) => {
    const form = e.currentTarget;

    if (isSubmitting) return;

    if (!API_URL) {
      setStatus({
        type: "error",
        message: "API configuration is missing. Please try again later.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const formData = new FormData(form);
      const travelDate = formData.get("travelDate");

      if (!travelDate) {
        throw new Error("Please select your travel date.");
      }

      const [year, month, day] = travelDate.split("-");
      const formattedDate = `${day}/${month}/${year}`;

      const enquiryData = {
        name: formData.get("fullName").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        destination: formData.get("destination"),
        travelDate: formattedDate,
        travellers: formData.get("travellers"),
        message: formData.get("message").trim(),
      };

      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      form.reset();

      setStatus({
        type: "success",
        message:
          "Your enquiry has been submitted successfully! Our team will contact you soon.",
      });
    } catch (error) {
      console.error("Booking enquiry submission failed:", error);

      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <header
        style={
          isOverlayPage
            ? {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 1000,
            }
            : undefined
        }
      >
        <nav>
          <div
            className={`max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 gap-3 ${isOverlayPage
              ? "bg-transparent"
              : "bg-[#f8f8f8] xl:bg-transparent"
              }`}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center mr-auto">
              <img
                src={nestroamlogo}
                alt="Nestroam Holidays Pvt Ltd logo"
                width={238}
                height={236}
                decoding="async"
                className="w-[100px] xl:w-[118px] lg:w-[118px] h-auto"
              />
            </Link>

            {/* Right Buttons */}
            <div className="flex items-center gap-3 xl:order-2">

              {/* Book Now */}
              <button
                type="button"
                onClick={() => setIsBookingOpen(true)}
                className="bg-[#1A2A4C] xl:bg-[#1a2a4c59] text-white py-2 pl-6 pr-4 rounded-[100px] flex items-center gap-2 cursor-pointer border border-white hover:bg-[#8DB828] hover:text-[#fff] transition-all duration-300 hover:border-[#8DB828]"
              >
                Book Now
                <img src={arrowright} alt="" />
              </button>

              {/* Hamburger Button */}
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center w-10 h-10 text-[#1a2a4c] rounded-lg xl:hidden hover:bg-white/10 focus:outline-none border"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-controls="navbar-sticky"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 7h14M5 12h14M5 17h14"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Navigation Menu */}
            <div
              id="navbar-sticky"
              className={`w-full xl:flex xl:w-auto xl:order-1 ${isMenuOpen ? "block" : "hidden"
                }`}
            >
              <ul className="flex flex-col items-center p-4 xl:p-0 mt-4 font-normal xl:flex-row xl:space-x-6 xl:mt-0 bg-[#eaeaea] xl:bg-transparent rounded-[20px]">

                {/* Home */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    Home
                  </Link>
                </li>

                {/* Destinations Dropdown */}
                <li
                  className="relative w-full xl:w-auto"
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1280) {
                      setIsDestinationOpen(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 1280) {
                      setIsDestinationOpen(false);
                      setOpenDestinationSlug(null);
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setIsDestinationOpen(!isDestinationOpen)}
                    className={`${navLinkColor} flex items-center justify-between gap-2 py-3 xl:py-2 w-full hover:text-[#e0ff98] duration-200`}
                    aria-expanded={isDestinationOpen}
                  >
                    Destinations

                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${isDestinationOpen ? "rotate-180" : ""
                        }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* State and sub-destination menu */}
                  <div
                    className={`xl:absolute xl:top-full xl:left-0 xl:pt-3 z-50 w-full xl:w-[330px] ${isDestinationOpen ? "block" : "hidden"
                      }`}
                  >
                    <ul className="bg-white rounded-xl shadow-xl p-3 space-y-1">
                      <li>
                        <Link
                          to="/destinations"
                          onClick={closeMenu}
                          className="bg-gray-100 block px-4 py-3 rounded-lg text-[#1A2A4C] hover:bg-[#8DB828] hover:text-white transition-all duration-300"
                        >
                          All Destinations
                        </Link>
                      </li>

                      {destinations.map((destination) => {
                        const subDestinations = destination.subDestinations ?? [];
                        const hasSubDestinations = subDestinations.length > 0;
                        const isSubMenuOpen = openDestinationSlug === destination.slug;

                        return (
                          <li
                            key={destination.slug}
                            className={hasSubDestinations ? "relative" : ""}
                            onMouseEnter={() => {
                              if (hasSubDestinations && window.innerWidth >= 768) {
                                setOpenDestinationSlug(destination.slug);
                              }
                            }}
                            onMouseLeave={() => {
                              if (hasSubDestinations && window.innerWidth >= 768) {
                                setOpenDestinationSlug(null);
                              }
                            }}
                          >
                            {hasSubDestinations ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenDestinationSlug((current) =>
                                      current === destination.slug ? null : destination.slug
                                    )
                                  }
                                  className="w-full flex items-center justify-between gap-3 bg-gray-100 px-4 py-3 rounded-lg text-[#1A2A4C] hover:bg-[#8DB828] hover:text-white transition-all duration-300"
                                  aria-expanded={isSubMenuOpen}
                                >
                                  <span>{destination.name}</span>
                                  <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${isSubMenuOpen ? "rotate-180 md:-rotate-90" : "md:-rotate-90"
                                      }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M19 9l-7 7-7-7"
                                    />
                                  </svg>
                                </button>

                                <ul
                                  className={`${isSubMenuOpen ? "block" : "hidden"} md:absolute flex flex-wrap xl:flex-col xl:gap-0 xl:left-77 xl:top-0  xl:w-[80%]  gap-3  md:top-12 md:w-[100%] md:z-[60] bg-white border-l-0 rounded-r-2xl  p-3 space-y-1 shadow-mist-400 border-1 border-transparent
  [background:linear-gradient(#ffff,#ffff)_padding-box,linear-gradient(90deg,#ffff,#8db828,#8db828)_border-box]`}
                                >
                                  {subDestinations.map((subDestination) => (
                                    <li key={subDestination.slug}>

                                      <Link
                                        to={subDestination.link}
                                        onClick={closeMenu}
                                        className="group bg-gray-100 flex flex-row-reverse justify-between items-center gap-1 block px-4 py-2 rounded-lg text-[#1A2A4C] hover:bg-[#8DB828] hover:text-white transition-all duration-300"
                                      >
                                        <svg
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="1.8"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          aria-hidden="true"
                                          className="h-4 w-4 text-lime-600 transition-colors duration-300 group-hover:text-white"
                                        >
                                          <path d="M4 12h16M14 6l6 6-6 6"></path>
                                        </svg>

                                        {subDestination.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </>
                            ) : destination.link ? (
                              <Link
                                to={destination.link}
                                onClick={closeMenu}
                                className="flex items-center justify-between gap-3 bg-gray-100 px-4 py-3 rounded-lg text-[#1A2A4C] hover:bg-[#8DB828] hover:text-white transition-all duration-300"
                              >
                                <span>{destination.name}</span>
                                <span className="flex items-center gap-2 shrink-0">
                                  {destination.status === "coming-soon" && (
                                    <span className="whitespace-nowrap rounded-full bg-[#fff3d7] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#805d1b]">
                                      Coming soon
                                    </span>
                                  )}
                                  <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                  >
                                    <path d="M4 12h16M14 6l6 6-6 6" />
                                  </svg>
                                </span>
                              </Link>
                            ) : (
                              <div
                                aria-disabled="true"
                                title="More destinations coming soon"
                                className="flex items-center justify-between gap-3 bg-gray-50 px-4 py-3 rounded-lg text-[#78808D] cursor-not-allowed select-none"
                              >
                                <span>{destination.name}</span>
                                <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-[#B8A65F]">
                                  <svg
                                    className="w-[11px] h-[11px] opacity-80"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                  >
                                    <path d="M12 1.2 14.2 6.1 19.3 3.6 18 8.1 23 10.1 18.6 12.7 22.4 16.6 17.6 17.1 17.8 22.2 13.3 19.5 10.2 23 8.4 18.2 3.3 19 5.1 14.3 1 12 5.1 9.1 3.4 4.4 8.5 5.6 10 1.3Z" />
                                  </svg>
                                  <span>Coming soon</span>
                                </span>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>

                {/* Tour Package */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/tour-packages"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    Tour Package
                  </Link>
                </li>

                {/* Adventures */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/adventures"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    Adventures
                  </Link>
                </li>

                {/* Travel Blog */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/blogs"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    Travel Blog
                  </Link>
                </li>

                {/* About Us */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/about"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    About Us
                  </Link>
                </li>

                {/* Contact Us */}
                <li className="w-full xl:w-auto">
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className={`${navLinkColor} block py-3 xl:py-2 hover:text-[#e0ff98] duration-200`}
                  >
                    Contact Us
                  </Link>
                </li>

                {/* WhatsApp / Call */}
                <li className="relative mt-3 xl:mt-0">

                  {/* Mobile & Tablet Call */}
                  <a
                    href="tel:+919671773155"
                    className="bg-white px-6 py-3 rounded-[100px] flex xl:hidden items-center gap-3 text-[#1A2A4C] whitespace-nowrap w-80"
                  >
                    <img src={whatsapp} alt="Call" />
                    +91-9671773155
                  </a>

                  {/* Desktop WhatsApp */}
                  <a
                    href="https://wa.me/919671773155?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20travel%20packages."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white px-4 py-2 rounded-[100px] hidden xl:flex items-start gap-2 text-[#1A2A4C] whitespace-nowrap"
                  >
                    <img src={whatsapp} alt="WhatsApp" />
                    +91-9671773155
                  </a>

                  <div className="relative">
                    <span className="quicky bg-[#8DB828] absolute right-8 px-3 py-1 rounded-b-[8px] text-white text-[12px]">
                      Quick Call
                    </span>
                  </div>
                </li>

              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            data-lenis-prevent
            className="relative bg-white w-full max-w-[750px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-[25px] p-6 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-5 right-5 text-[#1A2A4C] text-3xl leading-none hover:text-[#8DB828] transition-colors"
              aria-label="Close booking form"
            >
              &times;
            </button>

            {/* Heading */}
            <span className="inline-flex bg-[#8fc31f] text-[#1d2d50] text-sm font-semibold px-6 py-2 rounded-full mb-4">
              Book Your Trip
            </span>

            <h2 className="text-[30px] font-bold text-[#1d2d50] mb-3">
              Let's Plan Your Trip
            </h2>

            <p className="text-[#414141] text-[15px] mb-7">
              Share your travel details and we'll help you plan your perfect getaway.
            </p>

            <TravelEnquiryForm
              onSubmit={handleContact}
              buttonText="Submit Enquiry"
              isSubmitting={isSubmitting}
              status={status}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;