import Divider from "./ui/Divider";

import City1 from "../assets/city1.jpeg";
import City2 from "../assets/city2.jpeg";
import City3 from "../assets/city3.jpeg";
import City4 from "../assets/city4.jpeg";
import City5 from "../assets/city5.jpeg";
import City6 from "../assets/city6.jpeg";

const Cities = [
  {
    image: City1,
    name: "Lagos",
    noOfHotels: "3,761",
  },
  {
    image: City2,
    name: "Abuja",
    noOfHotels: "1,361",
  },
  {
    image: City3,
    name: "Calabar",
    noOfHotels: "300",
  },
  {
    image: City4,
    name: "Port Harcourt",
    noOfHotels: "507",
  },
  {
    image: City5,
    name: "Owerri",
    noOfHotels: "233",
  },
  {
    image: City6,
    name: "Uyo",
    noOfHotels: "241",
  },
];

const PopularCities = () => {
  return (
    <section className="max-w-300 px-5 mx-auto text-center">
      <h2 className="text-2xl mb-3 font-semibold">
        Popular cities with Hotels.ng travellers
      </h2>
      <p className="text-lg font-medium">
        See the top destinations people are traveling to
      </p>
      <Divider />
      <div className="max-w-251 mx-auto px-3.75 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {Cities.map((city, index) => (
          <div
            className="popular-city-card cursor-pointer relative rounded-sm overflow-hidden min-h-75 max-h-75 group"
            key={index}
          >
            <img
              src={city.image}
              alt={city.name}
              className="h-full w-full object-cover"
            />
            <div className="popular-city-card-details bg-[#33333380] w-full h-full text-white flex items-center justify-center text-center absolute top-0 left-0">
              <div className="text-center">
                <span className="text-base mb-4">{city.noOfHotels} </span>{" "}
                <br />
                <span className="text-lg mt-8">{city.name} hotels</span>
              </div>
            </div>
            <div className="popular-city-card-popup bg-[#00000080] w-full h-[33.33%] text-white flex justify-center items-center text-center absolute left-0 bottom-[-50%] transition-bottom duration-[0.25s] ease-in-out group-hover:bottom-0">
              <button className="book-hotel-btn text-white px-5 py-2.5 rounded-md border-2 border-white text-base capitalize bg-transparent hover:bg-[#00aeff] hover:border-[#00aeff] cursor-pointer">
                Book Hotels in {city.name.split(" ")[0]}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularCities;
