import { useState } from "react";

const carDetails = {
  title: "Tata Curvv Concept",
  description: "Differentiated SUV Coupe design that looks modern and sporty.",
  imageUrl: "/src/assets/images/events/curvv-5-1920x1067-new.webp",
  features: [
    "The slim upper DRL and triangular headlamp design give a recognizable signature.",
    "Signature horizontal LED tail lamp provides a dynamic and futuristic appeal.",
    "State-of-the-art technology with high-quality premium materials.",
    "Large offset rear and front fenders enhance presence.",
  ],
  paragraphs: [
    "Tata Motors has been a pioneer in the Mauritius SUV market, always pushing boundaries of technology and innovation while developing products for Mauritius.",
    "With Tata Motors' radical new approach to design, they bring to life the Tata CURVV, a dynamic and modern SUV that combines the toughness and durability of an SUV with the elegant and sporty silhouette of a coupe.",
  ],
};

const ArticleComponent = () => {
  return (
    <div className="w-full mx-auto p-6">
      <p className="text-2xl font-bold text-gray-800 mb-2">
        {carDetails.title}
      </p>
      <img
        src={carDetails.imageUrl}
        alt={carDetails.title}
        className="w-full mb-4"
      />

      <p className="text-gray-600 mb-4">{carDetails.description}</p>

      <div className="mt-4 text-gray-700">
        <ul className="list-disc pl-5 space-y-2">
          {carDetails.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
        {carDetails.paragraphs.map((para, index) => (
          <p key={index} className="mt-4">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ArticleComponent;
