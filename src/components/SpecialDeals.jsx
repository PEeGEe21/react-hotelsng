const SpecialDeals = () => {
  return (
    <section className="text-center bg-[#f5f5f5] px-5 py-10 subscribe-section max-w-full mx-auto">
      <h2 className="text-2xl mb-3 font-semibold">Special Hotel Deals and Offers</h2>
      <p className="text-lg font-medium">
        Enter your email address to receive secret hotels deals
      </p>

      <form className="subscribe-container w-full max-w-150 mx-auto mt-10 flex flex-wrap items-center justify-between gap-16">
        <div className="search-field-container flex-1 relative w-full">
          <input
            type="text"
            name="location"
            className="px-10 h-11 border border-[#aaaaaa] text-base w-full rounded-md flex-1"
            placeholder="Enter your email address"
            // value="Lagos"
            aria-label="Enter a location"
          />
        </div>
        <input
          type="submit"
          value="Subscribe"
          className="subscribe-button w-29.5 h-11 rounded-lg bg-[#00aeff] text-white text-base border-none cursor-pointer px-5"
          aria-label="Search Button"
        />
      </form>
    </section>
  );
};

export default SpecialDeals;
