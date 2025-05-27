import React from "react";

const CarModelDisplay = ({ brand = "Tata", label = "Model", imageSrc }) => {
  return (
    <div className="w-full flex justify-center items-end h-64 bg-[#282828] relative">
      <div className="absolute top-6 text-center text-white">
        <h3 className="text-sm text-gray-300 font-light">{brand}</h3>
        <h2 className="text-xl font-semibold">{label}</h2>
      </div>
      <div className="absolute bottom-[-20px]">
        <img
          src={imageSrc}
          alt={`${brand} ${label}`}
          className="w-64 object-contain opacity-60"
        />
      </div>
    </div>
  );
};

export default CarModelDisplay;
