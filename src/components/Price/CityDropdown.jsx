import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const CityDropdown = ({ cities, selectedCity, setSelectedCity }) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative w-full mx-auto">
      <div
        className="border-b border-gray-500 w-full pb-2 flex items-center justify-between cursor-pointer bg-white px-3 py-2 shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-gray-800 text-lg">{selectedCity}</span>
        {isOpen ? (
          <ChevronUp
            className="text-gray-600 transition-transform duration-200"
            size={18}
          />
        ) : (
          <ChevronDown
            className="text-gray-600 transition-transform duration-200"
            size={18}
          />
        )}
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-full bg-white border border-gray-300 shadow-lg z-50">
          <div className="px-4 py-2 border-b border-gray-300 sticky top-0 bg-white">
            <input
              type="text"
              className="w-full bg-transparent appearance-none focus:outline-none text-gray-800 text-lg placeholder-gray-500 border-b border-gray-400 pb-1"
              placeholder="Search City"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>

          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {filteredCities.length == 0 ? (
              <p className="px-4 py-2 text-gray-500 bg-gray-100">
                No cities found
              </p>
            ) : (
              filteredCities.map((city) => (
                <div
                  key={city}
                  className={`px-4 py-2 text-gray-800 cursor-pointer hover:bg-gray-200 text-start ${
                    city == selectedCity ? "font-bold bg-gray-100" : ""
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
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CityDropdown;
