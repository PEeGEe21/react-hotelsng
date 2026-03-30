import { AllCitiesData } from "../lib/citiesData";
import Divider from "./ui/Divider";

const AllCities = () => {
  return (
    <div>
      <section className="max-w-300 px-5 mx-auto text-center">
        <h2 className="text-2xl mb-3 font-semibold">
          Which City Do You Want To Book A Hotel?
        </h2>
        <p className="text-lg font-medium">
          13,093 hotels in 489 cities / towns in Nigeria
        </p>
        <Divider />
        <div className="mx-auto px-3.75 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 text-left gap-x-8 gap-y-4 mt-10">
          {AllCitiesData.map((city, index) => (
            <div className="rounded-md" key={index}>
              <h3 className="text-[16.8px] text-[#00aeff] font-bold">
                Hotels in {city.name}
              </h3>
              <p className="text-sm mt-1 font-normal">
                {city.noOfHotels} hotels in {city.name} with over
                {city.noOfReviews} hotel reviews
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllCities;
