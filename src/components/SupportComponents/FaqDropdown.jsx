import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { TabList } from "./faqsData";

const FaqDropdown = ({ selectedCategory, setSelectedCategory }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-[80%] mx-auto text-[#383737 text-base">
      <div
        className="border-b-2 border-b-[#383737] w-full pb-2 flex items-center justify-between cursor-pointer bg-white px-3 py-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[#383737] text-lg font-medium">
          {TabList.find((tab) => tab.category == selectedCategory)?.title ??
            selectedCategory}
        </span>
        {isOpen ? (
          <ChevronUp
            className="text[#383737] transition-transform duration-200 font-medium"
            size={18}
          />
        ) : (
          <ChevronDown
            className="text[#383737] transition-transform duration-200 font-medium"
            size={18}
          />
        )}
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-full bg-white border shadow-md border-gray-100 z-50 font-medium">
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {TabList.map(({ title, category }) => (
              <div
                key={category}
                className={`px-4 py-2 text-[#383737] cursor-pointer hover:bg-gray-200 font-medium ${
                  category == selectedCategory ? "bg-gray-100" : ""
                }`}
                onClick={() => {
                  setSelectedCategory(category);
                  setIsOpen(false);
                }}
              >
                {category}
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #7a8084;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f5f5f5;
        }
      `}</style>
    </div>
  );
};

export default FaqDropdown;
