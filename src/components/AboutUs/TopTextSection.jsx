import React from "react";

// const description = `At Tata Motors, it’s not about a new car it’s about a new experience. We constantly strive for happy drives and beautiful journeys. We bring innovation to categories and new life to old icons. We evolve every day, taking pride in our style and prioritizing your safety. We assure you a drive that stays New Forever. Welcome to Tata Motors.`;

const TopTextSection = ({ description }) => {
  return (
    <div className="w-full bg-[#e5e5e5] px-3 md:px-10 py-6">
      <p className="text-base font-light lg:text-lg text-[#383737] leading-relaxed max-w-6xl mx-auto">
        {description}
      </p>
    </div>
  );
};

export default TopTextSection;
