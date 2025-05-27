import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cities } from "../../utils/constant";

const CityDropdown = () => {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredCities =
    search.trim() == ""
      ? cities
      : cities.filter((city) =>
          city.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <div className="relative w-full">
      <div
        className="border-b-2 border-white w-full pb-2 flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-white text-lg">
          {selectedCity || "Select City"}
        </span>
        <ChevronDown className="text-white" size={18} />
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-full bg-[#222] border border-gray-600 shadow-lg rounded-md z-50">
          <div className="px-4 py-2 border-b border-gray-600 sticky top-0 bg-[#222]">
            <input
              type="text"
              className="w-full bg-transparent appearance-none focus:outline-none text-white text-lg placeholder-gray-400 border-b border-gray-500 pb-1"
              placeholder="Search City"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {cities.length > 0 ? (
              cities.map((city) => (
                <div
                  key={city}
                  className={`px-4 py-2 text-white cursor-pointer hover:bg-gray-700 ${
                    city == selectedCity ? "font-bold" : ""
                  }`}
                  onClick={() => {
                    setSelectedCity(city);
                    setSearch("");
                    setIsOpen(false);
                  }}
                >
                  {city.toUpperCase()}
                </div>
              ))
            ) : (
              <>
                <p className="px-4 py-2 text-gray-400">No cities found</p>
                {cities.map((city) => (
                  <div
                    key={city}
                    className={`px-4 py-2 text-white cursor-pointer hover:bg-gray-700 ${
                      city == selectedCity ? "font-bold" : ""
                    }`}
                    onClick={() => {
                      setSelectedCity(city);
                      setSearch("");
                      setIsOpen(false);
                    }}
                  >
                    {city.toUpperCase()}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CityDropdown;
