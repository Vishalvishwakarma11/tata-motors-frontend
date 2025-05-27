import { useState } from "react";
import { HiMoon } from "react-icons/hi2";
import { MdSunny } from "react-icons/md";

const DayNightToggle = ({ imageCity, imageOutdoor }) => {
  const [value, setValue] = useState(0);
  const [isCity, setIsCity] = useState(true);

  const currentImages = isCity ? imageCity : imageOutdoor;
  const maxIndex = currentImages.length - 1;

  const handleTabChange = (isCitySelected) => {
    setIsCity(isCitySelected);
    setValue(0);
  };

  return (
    <div className="relative w-full px-4 max-w-[1270px] mx-auto">
      <img
        src={currentImages[value]}
        alt="Day to Night Transition"
        className="w-full object-cover"
      />

      <div className="w-full mt-4 md:absolute md:bottom-12 md:left-0 md:right-0 md:px-10 lg:px-20 md:mt-0">
        <div className="p-4 md:p-6 flex flex-wrap justify-center md:justify-between items-center gap-4 w-full mx-auto bg-[#282828]">
          <div className="flex gap-4">
            <button
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                isCity ? "text-white" : "text-gray-400 hover:text-white"
              }`}
              onClick={() => handleTabChange(true)}
            >
              City
            </button>
            <button
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                !isCity ? "text-white" : "text-gray-400 hover:text-white"
              }`}
              onClick={() => handleTabChange(false)}
            >
              Outdoor
            </button>
          </div>

          <div className="flex items-center gap-4 flex-grow">
            <span
              className={`text-lg transition-colors ${
                value > maxIndex / 2 ? "text-gray-400" : "text-white"
              }`}
            >
              <MdSunny />
            </span>
            <input
              type="range"
              min="0"
              max={maxIndex}
              step="1"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="w-full"
            />
            <span
              className={`text-lg transition-colors ${
                value > maxIndex / 2 ? "text-white" : "text-gray-400"
              }`}
            >
              <HiMoon />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayNightToggle;
