import React, { useRef, useState } from "react";

// Reusable Input Icon
const FieldIcon = ({ type }) => {
  const paths = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
    email: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="1" />
        <path d="m2 6 10 8 10-8" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    travellers: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5.5 h-5.5 shrink-0 text-[#8fc31f]"
    >
      {paths[type]}
    </svg>
  );
};

const TravelEnquiryForm = ({
  onSubmit,
  buttonText = "Send Enquiry",
  className = "",
  isSubmitting = false,
  status = { type: "", message: "" },
  defaultDestination = "",
}) => {
  const travelDateRef = useRef(null);

  // Custom field states
  const [destination, setDestination] = useState(defaultDestination);
  const [customDestination, setCustomDestination] = useState("");

  const [travellers, setTravellers] = useState("");
  const [customCategory, setCustomCategory] = useState("");

  const openDatePicker = () => {
    const dateInput = travelDateRef.current;

    if (!dateInput || isSubmitting) return;

    try {
      if (typeof dateInput.showPicker === "function") {
        dateInput.showPicker();
      } else {
        dateInput.focus();
      }
    } catch {
      dateInput.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isSubmitting && onSubmit) {
      onSubmit(e);
    }
  };

  const inputStyle =
    "w-full bg-transparent outline-none text-[16px] text-[#333] placeholder:text-[#808080]";

  const fieldStyle =
    "flex items-center gap-3 border-b border-[#d6d6d6] pb-2 focus-within:border-[#8fc31f] transition-colors";

  return (
    <form onSubmit={handleSubmit} className={className}>
      {/* Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-7 form-style-font">
        {/* Full Name */}
        <div className={fieldStyle}>
          <FieldIcon type="user" />
          <input
            type="text"
            name="fullName"
            placeholder="Full Name*"
            required
            minLength={2}
            maxLength={100}
            disabled={isSubmitting}
            className={inputStyle}
          />
        </div>

        {/* Email */}
        <div className={fieldStyle}>
          <FieldIcon type="email" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            maxLength={254}
            disabled={isSubmitting}
            className={inputStyle}
          />
        </div>

        {/* Phone */}
        <div className={fieldStyle}>
          <FieldIcon type="phone" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone*"
            required
            maxLength={30}
            disabled={isSubmitting}
            className={inputStyle}
          />
        </div>

        {/* Destination */}
        <div className={fieldStyle}>
          <FieldIcon type="location" />

          <select
            name={destination === "custom" ? "" : "destination"}
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              setCustomDestination("");
            }}
            required
            disabled={isSubmitting}
            className={`${inputStyle} cursor-pointer ${destination ? "text-[#333]" : "text-[#808080]"
              }`}
          >
            <option value="" disabled>Select Destination</option>
            <option value="Dharamshala">Dharamshala</option>
            <option value="Mcleod Ganj">Mcleod Ganj</option>
            <option value="Manali">Manali</option>
            <option value="Shimla">Shimla</option>
            <option value="Kasol">Kasol</option>
            <option value="Spiti">Spiti Valley</option>
            <option value="Jammu & Kashmir">Jammu & Kashmir</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttarakhand">Uttarakhand</option>
            <option value="Leh Ladakh">Leh Ladakh</option>
            <option value="Sikkim">Sikkim</option>
            <option value="Kerala">Kerala</option>
            <option value="Goa">Goa</option>
            <option value="custom">Enter Custom Destination</option>

          </select>
        </div>

        {/* Custom Destination */}
        {destination === "custom" && (
          <div className={fieldStyle}>
            <FieldIcon type="location" />

            <input
              type="text"
              name="destination"
              value={customDestination}
              onChange={(e) => setCustomDestination(e.target.value)}
              placeholder="Enter Custom Destination Here*"
              required
              maxLength={100}
              disabled={isSubmitting}
              className={inputStyle}
            />
          </div>
        )}

        {/* Travel Date */}
        <div
          className={`${fieldStyle} cursor-pointer`}
          onClick={openDatePicker}
        >
          <FieldIcon type="calendar" />
          <input
            ref={travelDateRef}
            type="date"
            name="travelDate"
            required
            min={new Date().toISOString().split("T")[0]}
            disabled={isSubmitting}
            className={`${inputStyle} text-[#808080] cursor-pointer`}
          />
        </div>

        {/* Travellers */}
        <div className={fieldStyle}>
          <FieldIcon type="travellers" />

          <select
            name={travellers === "custom" ? "" : "travellers"}
            value={travellers}
            onChange={(e) => {
              setTravellers(e.target.value);
              setCustomCategory("");
            }}
            required
            disabled={isSubmitting}
            className={`${inputStyle} cursor-pointer ${travellers ? "text-[#333]" : "text-[#808080]"
              }`}
          >
            <option value="1">1 Traveller</option>
            <option value="2">2 Travellers</option>
            <option value="3-5">3-5 Travellers</option>
            <option value="6-10">6-10 Travellers</option>
            <option value="10+">10+ Travellers</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {/* Custom Travellers */}
        {travellers === "custom" && (
          <div className={fieldStyle}>
            <FieldIcon type="travellers" />

            <input
              type="number"
              name="travellers"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              placeholder="Enter Custom Travellers*"
              min="1"
              required
              disabled={isSubmitting}
              className={inputStyle}
            />
          </div>
        )}
      </div>

      {/* Message */}
      <div className="mt-8">
        <textarea
          name="message"
          rows="3"
          maxLength={15000}
          placeholder="Tell us about your plan, budget or any specific requirement..."
          disabled={isSubmitting}
          className="w-full resize-none bg-[#f5f5f5] rounded-[18px] px-5 py-4 text-[15px] md:text-[16px] text-[#333] placeholder:text-[#888] outline-none focus:ring-1 focus:ring-[#8fc31f] transition-all"
        />
      </div>

      {/* Submission Status */}
      {status.message && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-5 text-sm font-medium ${status.type === "success"
            ? "text-green-700"
            : "text-red-600"
            }`}
        >
          {status.message}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="cursor-pointer submitted mt-7 inline-flex items-center gap-3 bg-[#1d2d50] text-white text-[17px] font-semibold px-9 py-4 rounded-full transition-all duration-300 hover:bg-[#8fc31f] hover:text-[#1d2d50] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : buttonText}

        {!isSubmitting && (
          <span className="text-[22px] leading-none">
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
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </span>
        )}
      </button>
    </form>
  );
};

export default TravelEnquiryForm;