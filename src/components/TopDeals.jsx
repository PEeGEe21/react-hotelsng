import Divider from "./ui/Divider";
import Hotel1 from "../assets/hotel1.jpeg";
import Hotel2 from "../assets/hotel2.jpeg";
import Hotel3 from "../assets/hotel3.jpeg";
import Hotel4 from "../assets/hotel4.jpeg";
import Hotel5 from "../assets/hotel5.jpeg";
import Hotel6 from "../assets/hotel6.jpeg";

const Hotels = [
  {
    image: Hotel1,
    name: "Mexiloyd Hotels",
    noOfHotels: "Port harcourt, Rivers",
    discount: "20%",
  },
  {
    image: Hotel2,
    name: "Transcorp Hotels",
    noOfHotels: "Calabar, Cross River",
    discount: "20%",
  },
  {
    image: Hotel3,
    name: "Best Premier Maitama",
    noOfHotels: "Maitama, Abuja",
    discount: "28%",
  },
  {
    image: Hotel4,
    name: "Hotel D Ritz",
    noOfHotels: "Ede, Osun",
    discount: "19%",
  },
  {
    image: Hotel5,
    name: "E-Gold Hotel, Maitama",
    noOfHotels: "Maitama, Abuja",
    discount: "23%",
  },
  {
    image: Hotel6,
    name: "Ikeja Budget Hotels",
    noOfHotels: "Ikeja, Lagos",
    discount: "20%",
  },
];

const TopDeals = () => {
  return (
    <section className="max-w-300 px-5 mx-auto text-center">
      <h2 className="text-2xl mb-3 font-semibold">Today's Top Hotel Deals</h2>
      <p className="text-lg font-medium">
        A selection of the best hotel deals, only available today
      </p>
      <Divider />

      <div className="max-w-251 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 px-3.75">
        {Hotels.map((hotel, index) => (
          <div
            className="group flex flex-col bg-white rounded-sm border border-[#bdbdbd] text-left relative min-h-87.5"
            key={index}
          >
            <div className="flex-1 cursor-pointer relative">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
              <div className="w-full h-full top-0 bottom-0 absolute pointer-events-none z-1 transition-all duration-300 ease-in group-hover:bg-[#0000002d]"></div>
            </div>
            <div className="discount-badge-container absolute top-[4%] -left-2.5 bg-[#fc8233] text-white px-1 py-2 rounded-tl-sm z-2">
              <div className="discount-badge relative">
                {/*  add the before css to the rv slant using tailwind css
                  .rv-slant:before {
                    content: "";
                    background-color: #cf5404;
                    width: 10px;
                    display: block;
                    position: absolute;
                    height: 12px;
                    transform: skewY(30deg);
                    transform-origin: 100% 70%;
                  }
                */}

                <span className="rv-slant absolute bottom-0.5 -left-2"></span>
                <span className="discount-amount bg-[#fc8233] py-1 px-2 -left-2.5 z-10 text-white">
                  Up to <b>{hotel.discount}</b> off
                </span>
              </div>
            </div>

            <div className="top-deals-card-details border-t border-[#bdbdbd] p-4">
              <h3 className="text-lg mb-3 font-bold text-[#00aeff]">
                {hotel.name}
              </h3>
              <p className="no-of-hotels text-[#657279] text-[15.5px]">
                {hotel.noOfHotels}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDeals;
