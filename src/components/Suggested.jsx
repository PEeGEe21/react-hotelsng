import Divider from "./ui/Divider";

const suggestedHotels = [
  {
    name: "Lagos",
    noOfHotels: "3,761",
  },
  {
    name: "Abuja",
    noOfHotels: "2786",
  },
  {
    name: "Port Harcourt",
    noOfHotels: "507",
  },
  {
    name: "Kaduna",
    noOfHotels: "370",
  },
  {
    name: "Uyo",
    noOfHotels: "241",
  },
  {
    name: "Ibadan",
    noOfHotels: "546",
  },
];

const Suggested = () => {
  return (
    <section className="max-w-300 px-5 mx-auto text-center">
      <h2 className="text-2xl mb-3 font-semibold">Suggested Destinations</h2>
      <p className="text-lg font-medium">
        Below are the most popular travel destinations in Nigeria
      </p>
      <Divider />
      <div className="max-w-251 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mt-10">
        {suggestedHotels.map((h, index) => {
          return (
            <div
              key={index}
              className="suggested-dest-card group hover:bg-[#00aeff] flex flex-col gap-2.5 rounded-sm border-2 border-[#00aeff] transition duration-300 ease-in cursor-pointer p-2.5 items-center justify-center"
            >
              <h3 className="text-lg text-[#00aeff] group-hover:text-white font-semibold">
                Hotels in {h.name}
              </h3>
              <p className="text-[#657279] group-hover:text-white text-sm">
                {h.noOfHotels} hotels
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Suggested;
