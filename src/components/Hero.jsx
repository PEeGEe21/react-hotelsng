import Calendar from "../assets/calendar.png";
import Search from "../assets/search.png";

const Hero = () => {
  return (
    <section
      className="relative h-[50vh]"
      style={{
        backgroundPosition: "50%",
        backgroundImage: "url(../assets/v7-homepage1.jpg)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="hero-content bg-[#33333380] w-full h-full text-white flex items-center justify-center text-center">
        <div>
          <h1 className="text-[2.5rem] mb-3 font-bold">
            Find and book hotels in Nigeria.
          </h1>
          <p className="text-lg">Search through 13,093 hotels in Nigeria</p>
        </div>
      </div>
      <div className="flex justify-between items-center mt-5 min-h-31.25 w-full absolute bottom-[-61.5px] ">
        <form className="flex sticky top-0 max-w-275 w-full h-full gap-2.5 justify-between items-center py-10 px-14 bg-white rounded-md mx-auto flex-wrap shadow-sm">
          <div className="relative flex-1">
            <input
              type="text"
              name="location"
              className="w-full h-11 rounded-lg border border-[#aaaaaa] px-5 text-xl flex-1"
              placeholder="Search for a city or particular hotel"
              aria-label="Enter a location"
            />
            {/* <img
              src={Search}
              alt=""
              className="absolute top-1/2 left-5 h-5 w-5"
            /> */}
          </div>

          <div className="flex-1 relative max-w-77">
            <input
              type="datetime-local"
              name="location"
              className="border border-[#aaaaaa] px-5 text-base w-full h-11 rounded-lg "
              placeholder="Enter a date"
              // value="Tue, 16 Apr - Wed, 17 Apr"
              aria-label="Enter a location"
            />
            {/* <img
              src={Calendar}
              alt=""
              className="absolute top-1/2 left-5 h-5 w-5"
            /> */}
          </div>

          <input
            type="submit"
            value="Find Hotels"
            className="w-39 h-11 rounded-lg bg-[#00aeff] text-white text-base border-none cursor-pointer "
            aria-label="Search Button"
          />
        </form>
      </div>
    </section>
  );
};

export default Hero;
