import React from "react";

const BookingCta = () => {
  return (
    <section className="text-center px-5 py-10 subscribe-section max-w-full mx-auto">
      <div className="get-more-bookings">
        <div className="mb-10">
          <h2 className="text-2xl mb-3 font-semibold">
            Get More Bookings for Your Hotel
          </h2>
          <p className="text-lg font-medium">
            Find out why over 13,137 hotels managers trust Hotels.ng
          </p>
        </div>
        <a
          href="#"
          className="get-more-bookings-button w-50 h-11 rounded-lg bg-[#00aeff] text-white text-base border-none py-[12.5px] px-5 mx-auto cursor-pointer"
        >
          Add Your Hotel
        </a>
      </div>
    </section>
  );
};

export default BookingCta;
