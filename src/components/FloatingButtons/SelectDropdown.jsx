import { useState } from "react";
import { ChevronDown } from "lucide-react";

const SelectDropdown = ({
  options = [],
  value,
  onChange,
  placeholder = "Select",
  theme = "light",
  maxHeight = "max-h-[150px]",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = search.trim()
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  const isDark = theme == "dark";
  const baseColor = isDark ? "text-white" : "text-black";
  const bgColor = isDark ? "bg-[#222]" : "bg-white";
  const borderColor = isDark ? "border-gray-600" : "border-gray-300";
  const hoverColor = isDark ? "hover:bg-gray-700" : "hover:bg-gray-100";

  return (
    <div className="relative w-full">
      <div
        className={`border-b-2 border-[#383737] min-h-[42px] pb-2 flex items-center justify-between cursor-pointer ${baseColor}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg">{value?.label || placeholder}</span>
        <ChevronDown size={18} />
      </div>

      {isOpen && (
        <div
          className={`absolute left-0 top-full mt-2 w-full z-50 ${bgColor} border ${borderColor} shadow-lg rounded-md`}
        >
          <div
            className={`px-4 py-2 border-b sticky top-0 ${bgColor} ${borderColor}`}
          >
            <input
              type="text"
              className={`w-full bg-transparent outline-none text-lg placeholder-gray-400 border-b border-gray-500 pb-1 ${baseColor}`}
              placeholder="Search Model"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          <div className={`${maxHeight} overflow-y-auto custom-scrollbar`}>
            {filtered.length > 0 ? (
              filtered.map((opt) => (
                <div
                  key={opt.value}
                  className={`px-4 py-2 cursor-pointer ${baseColor} ${hoverColor} ${
                    value?.value == opt.value ? "font-bold" : ""
                  }`}
                  onClick={() => {
                    onChange(opt);
                    setSearch("");
                    setIsOpen(false);
                  }}
                >
                  {opt.label.toUpperCase()}
                </div>
              ))
            ) : (
              <p className="px-4 py-2 text-gray-400">No models found</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectDropdown;
