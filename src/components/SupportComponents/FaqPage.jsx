import { useState } from "react";
import { TabList } from "./faqsData";
import FaqsTab from "./FaqsTab";
import FaqsAccordion from "./FaqsAccordion";

const FaqPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(TabList[0].category);

  return (
    <section className="bg-[#f9f9f9] py-10 sm:py-10">
      <div className="mx-auto px-6 sm:px-6 lg:px-20">
        <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#383737] mb-6">
          Most Viewed FAQs
        </p>
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <FaqsTab
            activeTab={selectedCategory}
            setActiveTab={setSelectedCategory}
          />
          <div className="flex-1">
            <FaqsAccordion selectedCategory={selectedCategory} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqPage;
