import React from "react";

const SectionIntro = ({ title, description }) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-5xl mx-auto">
        <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#383737] pt-12 sm:pt-16 pb-4 sm:pb-5">
          {title}
        </p>
        <p className="text-sm sm:text-base md:text-lg text-[#7a8084] pb-4 sm:pb-6">
          {description}
        </p>
      </div>
    </div>
  );
};

export default SectionIntro;
