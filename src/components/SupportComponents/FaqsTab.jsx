import { ChevronRight } from "lucide-react";
import { TabList } from "./faqsData";
import FaqDropdown from "./FaqDropdown";

const FaqsTab = ({ activeTab, setActiveTab }) => {
  return (
    <>
      <ol className="hidden md:block w-full md:w-[248px] lg:w-[500px] list-none m-0 p-0">
        {TabList.map((tab) => (
          <li
            key={tab.category}
            onClick={() => setActiveTab(tab.category)}
            className={`flex items-center justify-between bg-white border-l-4 py-[26px] pr-6 pl-5 cursor-pointer border-b border-[#eaeaec] transition
              ${
                activeTab == tab.category
                  ? "border-l-[#307fe2] font-semibold text-[#383737]"
                  : "text-gray-600 border-l-transparent"
              }`}
          >
            <span className="text-base md:text-lg font-medium">
              {tab.title}
            </span>
            <ChevronRight size={18} className="text-[#307fe2]" />
          </li>
        ))}
      </ol>

      <div className="block md:hidden">
        <FaqDropdown
          selectedCategory={activeTab}
          setSelectedCategory={setActiveTab}
        />
      </div>
    </>
  );
};

export default FaqsTab;
