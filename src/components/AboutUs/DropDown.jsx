import { useState } from "react";
import { ChevronDown } from "lucide-react";

const Dropdown = ({ filter, setFilter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const options = ["All", "News", "Events"];

  return (
    <div className="relative md:w-[15%]">
      <div
        className="border-b border-black py-2 cursor-pointer flex justify-between items-center text-gray-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[15px] font-medium">{filter}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute left-0 w-full bg-white shadow-md z-10 border">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                setFilter(option);
                setIsOpen(false);
              }}
              className={`px-4 py-2 text-[15px] cursor-pointer ${
                filter == option
                  ? "text-blue-600 font-semibold"
                  : "text-gray-800"
              } hover:bg-gray-100`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
