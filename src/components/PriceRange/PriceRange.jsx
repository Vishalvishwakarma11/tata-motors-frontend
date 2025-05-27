import { useState } from "react";
import { Search } from "lucide-react";
import Dropdown from "./Dropdown";

const PriceRange = () => {
  const [selectedCategory, setSelectedCategory] = useState("Compact SUV");
  const [selectedFeature, setSelectedFeature] = useState("Petrol, Automatic");
  const [selectedPrice, setSelectedPrice] = useState("10 to 15 Lakhs");

  const categories = [
    "Hatchback",
    "Compact Sedan",
    "Compact SUV",
    "SUV",
    "SUV Coupe",
  ];
  const features = [
    "Petrol, Manual",
    "Petrol, Automatic",
    "CNG, Manual",
    "Diesel, Manual",
    "Petrol, Dual Clutch",
  ];
  const prices = ["5 to 10 Lakhs", "10 to 15 Lakhs", "15 to 20 Lakhs"];

  return (
    <div className="bg-blue-500 bg-opacity-100 text-white p-4 md:p-9 w-full mx-auto">
      <button className="flex justify-between items-center font-semibold text-lg w-full md:hidden border-b border-[#003b84] pb-2">
        Find your perfect match
      </button>

      <div className="flex flex-col md:flex-row md:items-center flex-wrap gap-4 justify-center">
        {[
          {
            label: "Show me",
            value: selectedCategory,
            setValue: setSelectedCategory,
            options: categories,
          },
          {
            label: "vehicles that have",
            value: selectedFeature,
            setValue: setSelectedFeature,
            options: features,
          },
          {
            label: "of price range",
            value: selectedPrice,
            setValue: setSelectedPrice,
            options: prices,
          },
        ].map(({ label, value, setValue, options }, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center gap-2 w-full md:w-auto"
          >
            <span className="text-lg lg:text-xl font-[500] lg:leading-[20px] lg:pb-2 text-[#003b84]">
              {label}
            </span>
            <Dropdown
              label={label}
              options={options}
              selectedValue={value}
              onSelect={setValue}
            />
          </div>
        ))}

        <button className="border-2 border-white text-white px-6 py-2 flex items-center justify-center text-center gap-2 transition w-full md:w-auto">
          Search <Search size={16} />
        </button>
      </div>
    </div>
  );
};

export default PriceRange;
