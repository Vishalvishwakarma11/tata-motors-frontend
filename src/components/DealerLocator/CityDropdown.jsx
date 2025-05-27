import { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, LocateFixed } from "lucide-react";

const CityDropdown = ({ fetchCities, selectedCity, setSelectedCity }) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dropdownRef = useRef(null);

  const handleSearch = async (value) => {
    setSearch(value);
    setError("");

    if (value.length < 3) {
      setCities([]);
      return;
    }

    setLoading(true);
    try {
      const results = await fetchCities(value);
      setCities(results);
      if (results.length == 0) {
        setError("No cities found.");
      }
    } catch (err) {
      setError("Failed to fetch cities.");
    }
    setLoading(false);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto" ref={dropdownRef}>
      <div
        className="border-b-2 border-gray-800 w-full pb-2 flex items-center justify-between cursor-pointer bg-white px-3 py-2 shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <LocateFixed className="text-gray-800" size={18} />
          <span className="text-gray-800 text-lg">
            {selectedCity || "Select City"}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp
            className="text-gray-800 transition-transform duration-200"
            size={20}
          />
        ) : (
          <ChevronDown
            className="text-gray-800 transition-transform duration-200"
            size={20}
          />
        )}
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-full rounded-md border shadow-lg bg-white z-50">
          <div className="px-4 py-2 border-b border-gray-300 sticky top-0 bg-white">
            <input
              type="text"
              className="w-full bg-transparent focus:outline-none text-gray-800 text-lg placeholder-gray-500 border-b-2 border-[#307fe2] pb-1 cursor-text"
              placeholder="Search town, city, PIN"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              autoFocus
            />
          </div>

          {search.length > 0 && search.length < 3 && (
            <p className="px-4 py-2 text-gray-500 bg-gray-100 text-sm">
              Please enter 3 or more characters
            </p>
          )}

          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {loading && <p className="px-4 py-2 text-gray-500">Loading...</p>}
            {error && (
              <p className="px-4 py-2 text-gray-500 bg-gray-100">{error}</p>
            )}

            {cities.map((city) => (
              <div
                key={city}
                className={`px-4 py-2 text-gray-800 cursor-pointer hover:bg-gray-200 ${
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
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CityDropdown;
