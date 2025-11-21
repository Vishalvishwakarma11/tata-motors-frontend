import React, { useState } from "react";
import CityDropdown from "./CityDropdown";

const PriceTopSection = () => {
  const [selectedCity, setSelectedCity] = useState("BANSWARA");

  const cities = [
    "BANSWARA",
    "JAIPUR",
    "UDAIPUR",
    "JODHPUR",
    "MUMBAI",
    "DELHI",
    "PUNE",
    "LUCKNOW",
  ];

  return (
    <div className="mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-4xl text-[#383737] pb-4 font-semibold">
            Select your location
          </p>
          <p className="text-gray-600 text-sm">
            Choose your location for correct vehicle prices.
          </p>
        </div>

        <div className="w-full md:w-1/3 md:text-right">
          <label className="block text-gray-600 text-sm mb-1 text-start">
            City
          </label>
          <CityDropdown
            cities={cities}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceTopSection;
