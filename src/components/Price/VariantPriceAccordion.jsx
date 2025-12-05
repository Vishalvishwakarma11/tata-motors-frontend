import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const AccordionItem = ({ title, price, features }) => {
  const { paymentType } = useSelector((state) => state.price);
  const [isOpen, setIsOpen] = useState(() => {
    return window.innerWidth >= 768;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="flex flex-col bg-white">
      <div
        className="flex justify-between items-center relative z-10 p-4 py-10 md:cursor-default cursor-pointer bg-[#383737] transition duration-200"
        onClick={handleClick}
      >
        <p className="lg:text-[20px] md:text-lg text-base font-semibold text-white">
          {title}
        </p>
        <ChevronDown
          size={24}
          className={`transform transition-transform text-white md:hidden block ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      <div
        className={`bg-white flex flex-col justify-between h-full rounded ${
          isOpen ? "p-4 block" : "hidden"
        }`}
      >
        <ul className="list-disc pl-5 text-[#383737]">
          {features.length > 0 ? (
            features.map((feature, index) => (
              <li key={index} className="my-1">
                {feature}
              </li>
            ))
          ) : (
            <p className="text-[#383737] font-medium">No features available</p>
          )}
        </ul>
        <div className="p-2 mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-base font-light leading-4 text-[#383737]">
              Price *
            </span>
          </div>
          <p className="text-[10px] font-light mt-2">As from</p>
          <div className="flex justify-between items-center">
            <span className="lg:text-3xl md:text-2xl text-xl font-bold text-black">
              Rs.{" "}
              {paymentType == "Total"
                ? price.toLocaleString("en-ZA")
                : Math.floor(price / 48).toLocaleString("en-ZA")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0)
    return <p>No data available</p>;
  const matchedVariants = items[0]?.matchedVariants;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gap-y-16">
      {matchedVariants.map((variant, index) => (
        <AccordionItem
          key={index}
          title={variant.variantName || []}
          price={variant.price || 0}
          features={variant.details || []}
        />
      ))}
    </div>
  );
};

export default Accordion;
