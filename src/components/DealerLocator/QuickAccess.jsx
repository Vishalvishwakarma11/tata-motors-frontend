import { ArrowRight, CarFront, Headset, MessageSquareText } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const QuickAccess = () => {
  const links = [
    {
      icon: (
        <CarFront
          size={26}
          strokeWidth="1.2px"
          className="text-[#383737] text-2xl"
        />
      ),
      text: "Book a test drive",
      to: "/test-drive",
    },
    {
      icon: (
        <MessageSquareText
          size={26}
          strokeWidth="1.2px"
          className="text-[#383737] text-2xl"
        />
      ),
      text: "Submit an enquiry",
      to: "/service",
    },
    {
      icon: (
        <Headset
          size={26}
          strokeWidth="1.2px"
          className="text-[#383737] text-2xl"
        />
      ),
      text: "Contact us",
      to: "/contact",
    },
  ];

  return (
    <div className="p-8 lg:px-20 w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-y-6 bg-[#f8f8f8]">
      {links.map(({ icon, text, to }, index) => (
        <div key={index} className="flex items-center">
          <div className="w-16 h-16 bg-white rounded-full flex justify-center items-center mr-6 flex-shrink-0">
            {icon}
          </div>
          <Link
            to={to}
            className="flex items-center text-[#307fe2] no-underline"
          >
            <span className="text-sm font-normal leading-[17.6px] tracking-[0.64px] mr-2">
              {text}
            </span>
            <ArrowRight size={12} />
          </Link>
        </div>
      ))}
    </div>
  );
};

export default QuickAccess;
