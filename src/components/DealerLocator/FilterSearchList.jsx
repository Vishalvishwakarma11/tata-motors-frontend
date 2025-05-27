import { useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  ChevronDown,
  ChevronUp,
  X,
  Heart,
  Star,
  PhoneCall,
  Mail,
  LocateFixed,
} from "lucide-react";
import CityDropdown from "./CityDropdown";

const dealerships = [
  {
    id: 1,
    name: "TSB Motors Pvt Ltd",
    phone: "9414169966",
    email: "contact@tsbmotors.com",
    distance: "0.8 kms away",
    address:
      "Plot No 32, Near Durga Petrol Pump, Opp. J C Mill Compound Dahod Road, Banswara, Rajasthan, 327001",
    rating: 3.2,
    reviews: 45,
    openingHours: {
      weekdays: "9 AM to 6 PM",
      sunday: "10 AM to 5 PM",
    },
  },
  {
    id: 2,
    name: "Chambal Motocorp Llp",
    phone: "8291192895",
    email: "info@chambalmotocorp.com",
    distance: "1.8 kms away",
    address:
      "Dungarpur Link Road, Near Sai Kripa Vatika, Banswara, Rajasthan, 327001",
    rating: 4.4,
    reviews: 60,
    openingHours: {
      weekdays: "9 AM to 7 PM",
      sunday: "10 AM to 4 PM",
    },
  },
];

const filterOptions = [
  "Preowned Sales",
  "Accessories",
  "Service & Accessories",
  "Sales",
  "Authorized Service",
  "Parts",
];

const FilterSearchList = () => {
  const [city, setCity] = useState("BANSWARA, RJ");
  const [filteredList, setFilteredList] = useState(dealerships);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [isServiceExpanded, setIsServiceExpanded] = useState(true);
  const [expandedDealer, setExpandedDealer] = useState(null);

  const toggleAccordion = (id) => {
    setExpandedDealer(expandedDealer == id ? null : id);
  };

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleFilterChange = (filter) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]);
  };

  const useMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          )
            .then((response) => response.json())
            .then((data) => {
              if (data.address.city) {
                setCity(`${data.address.city}, ${data.address.state_code}`);
              } else {
                alert("Location not found. Please enter manually.");
              }
            })
            .catch(() => alert("Failed to get location."));
        },
        () => {
          alert("Location access denied. Please enable location services.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const renderStars = (rating, reviews) => {
    const totalStars = 5;
    const filledStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = totalStars - filledStars - halfStar;

    return (
      <div className="flex items-center text-[#307fe2]">
        {Array(filledStars)
          .fill(0)
          .map((_, index) => (
            <Star
              key={`filled-${index}`}
              size={16}
              strokeWidth="3px"
              className="text-[#307fe2]"
            />
          ))}
        {halfStar == 1 && (
          <Star key="half" size={16} className="text-[#307fe2] opacity-50" />
        )}
        {Array(emptyStars)
          .fill(0)
          .map((_, index) => (
            <Star key={`empty-${index}`} size={16} className="text-blue-300" />
          ))}
        <span className="ml-1 text-sm text-[#383737]">
          {rating.toFixed(1)} ({reviews})
        </span>
      </div>
    );
  };

  return (
    <div className="p-4 md:max-w-md relative overflow-hidden mx-auto">
      <div className="mb-4">
        <label className="block text-base font-medium text-[#7a8084]">
          Search by CITY or PIN
        </label>
        <CityDropdown selectedCity={city} setSelectedCity={setCity} />
      </div>

      <button
        onClick={useMyLocation}
        className="w-full flex items-center justify-end gap-2 pb-3  text-[#383737] rounded-md hover:bg-gray-200 transition"
      >
        <LocateFixed size={18} className="text-[#307fe2]" />
        <span className="text-base font-medium text-[#307fe2]">
          use my location
        </span>
      </button>

      {/* <button
        onClick={toggleFilter}
        className="w-full border-2 border-[#307fe2] text-[#307fe2] p-2 text-base font-normal no-underline pt-3 pb-3 leading-4 tracking-[0.64px] outline-none"
      >
        Filters {selectedFilters.length > 0 && `(${selectedFilters.length})`}
      </button> */}

      <button
        onClick={() => {}}
        className="w-full border-2 border-[#307fe2] text-[#307fe2] p-2 text-base font-normal no-underline pt-3 pb-3 leading-4 tracking-[0.64px] outline-none"
      >
        Search
      </button>

      {selectedFilters.length > 0 && (
        <div className="mt-2">
          {selectedFilters.map((filter) => (
            <span
              key={filter}
              className="inline-flex items-center bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm mr-2 mb-2"
            >
              {filter}
              <button
                onClick={() => handleFilterChange(filter)}
                className="ml-1 text-gray-500 hover:text-gray-700"
              >
                <X size={14} />
              </button>
            </span>
          ))}
          <button
            onClick={clearFilters}
            className="text-base font-normal leading-[17.6px] tracking-[0.64px] border-0 bg-transparent no-underline text-[#307fe2] mb-2 flex items-center"
          >
            Clear Filter <X size={16} className="ml-1" />
          </button>
        </div>
      )}

      {isFilterOpen && (
        <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full bg-black bg-opacity-50 flex items-center z-1000">
          <div className="bg-white w-full p-4 h-full">
            <div className="flex justify-between items-center mb-4">
              <p className="text-2xl leading-5 font-medium">Filters</p>
              <button onClick={toggleFilter} className="text-xl text-[#383737]">
                <IoClose />
              </button>
            </div>
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setIsServiceExpanded(!isServiceExpanded)}
            >
              <p className="text-[#7a8084] text-base leading-5 font-medium mb-2">
                Service
              </p>
              {isServiceExpanded ? <ChevronUp /> : <ChevronDown />}
            </div>
            {isServiceExpanded && (
              <div>
                {filterOptions.map((filter) => (
                  <div
                    key={filter}
                    className="flex items-center text-[#7a8084] mb-4 gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(filter)}
                      onChange={() => handleFilterChange(filter)}
                      className="w-5 h-5 text-blue-600 border-gray-800 focus:ring-blue-500"
                    />
                    <label className="ml-2 text-[#383737] text-lg leading-4 font-medium">
                      {filter}
                    </label>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-between mt-4">
              <button
                onClick={clearFilters}
                className="text-base font-normal leading-[17.6px] tracking-[0.64px] border-0 bg-transparent no-underline text-[#307fe2] mb-2 flex items-center"
              >
                Clear Filter <X size={16} className="ml-1" />
              </button>
            </div>
            <button
              onClick={toggleFilter}
              className="w-full border-2 border-[#307fe2] text-[#307fe2] p-2 text-base font-normal no-underline pt-3 pb-3 leading-4 tracking-[0.64px] outline-none"
            >
              Apply Filter
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-800">
        {dealerships.map((dealer) => (
          <div key={dealer.id} className="p-4 border-b bg-white mb-4">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAccordion(dealer.id)}
            >
              <h3 className="text-xl font-medium leading-5 ">{dealer.name}</h3>
              {expandedDealer == dealer.id ? <ChevronUp /> : <ChevronDown />}
            </div>

            {dealer.rating && (
              <div className="mt-1 pt-3 pl-3">
                {renderStars(dealer.rating, dealer.reviews)}
              </div>
            )}

            <div className="flex items-center text-blue-600 pt-3 pl-3">
              <PhoneCall
                size={16}
                className="mr-2 text-[#282828] cursor-pointer text-base "
              />
              <a href={`tel:${dealer.phone}`}>{dealer.phone}</a>
            </div>
            <p className="text-[#7a8084] pt-3 pl-3">{dealer.distance}</p>
            <p className="text-[#7a8084] pt-3 pl-3">{dealer.address}</p>
            <a href="#" className="text-blue-600 text-sm pt-3 pl-3">
              Get Directions →
            </a>

            {expandedDealer == dealer.id && (
              <div className="mt-2">
                <p className="font-normal text-[#7a8084] pt-3 pl-3">Services</p>
                <p className="text-[#383737] pl-3">{dealer.services}</p>

                <p className="font-normal text-[#7a8084] mt-2 pt-3 pl-3">
                  Opening Hours:
                </p>
                <p className="text-sm pl-3 text-[#383737]">
                  Monday - Saturday: {dealer.openingHours.weekdays}
                </p>
                <p className="text-sm pt-3 pl-3 text-[#383737]">
                  Sunday: {dealer.openingHours.sunday}
                </p>

                {dealer.email && (
                  <div className="flex items-center text-blue-600 pt-3 pl-3">
                    <Mail
                      size={16}
                      className="mr-2 text-[#307fe2] cursor-pointer text-base"
                    />
                    <a
                      href={`mailto:${dealer.email}`}
                      className="text-[#307fe2]"
                    >
                      {dealer.email}
                    </a>
                  </div>
                )}

                <button className="mt-2 text-sm flex items-center gap-1 pt-3 pl-3">
                  <Heart size={16} className="text-gray-600" />
                  <span className="text-[#307fe2]">Save</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterSearchList;
