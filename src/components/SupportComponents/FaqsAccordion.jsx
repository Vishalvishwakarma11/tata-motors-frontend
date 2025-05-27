import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";
import { questions } from "./faqsData";

const AccordionItem = ({ question, answer, isOpen, onToggle }) => (
  <div className="mb-4 bg-white transition-all duration-300">
    <button
      className={`flex justify-between items-start w-full p-4 lg:p-[26px_24px_26px_24px] text-left focus:outline-none text-[#383737] ${
        isOpen ? "border-b border-[#eaeaea]" : ""
      }`}
      onClick={onToggle}
    >
      <span className={`text-lg font-medium ${isOpen ? "" : "text-[#7a8084]"}`}>
        {question}
      </span>
      <span className="text-[#b2b4b7]">
        {isOpen ? (
          <Minus size={20} className="text-[#307fe2]" />
        ) : (
          <Plus size={20} className="text-[#307fe2]" />
        )}
      </span>
    </button>

    <div
      className={`transition-all duration-300 overflow-hidden ${
        isOpen ? "max-h-screen" : "max-h-0"
      }`}
    >
      {isOpen && (
        <p className="text-[#383737] font-light text-base leading-relaxed p-4">
          {answer}
        </p>
      )}
    </div>
  </div>
);

const FaqsAccordion = ({ selectedCategory }) => {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    setOpenIndex(null);
  }, [selectedCategory]);

  const categoryData = questions.find(
    (item) => item.category == selectedCategory
  );
  const faqItems =
    categoryData?.faq?.filter((q) => q.question && q.answer) || [];

  return (
    <div className="w-full mx-auto px-[30px]">
      {faqItems.length > 0 ? (
        faqItems.map((faq, index) => (
          <AccordionItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex == index}
            onToggle={() => setOpenIndex(openIndex == index ? null : index)}
          />
        ))
      ) : (
        <p className="text-gray-500 text-center p-6">No FAQs available.</p>
      )}
    </div>
  );
};

export default FaqsAccordion;
