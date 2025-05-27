import React, { useState } from "react";

const SafetyFeature = ({ heading, subHeading, content }) => {
  if (!content || content.length == 0) {
    return <p className="text-center text-xl">Loading safety data...</p>;
  }
  const [selectedFeature, setSelectedFeature] = useState(content[0] || {});

  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature);
  };

  return (
    <div className="text-white md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-2 space-y-4">
          <p className="text-3xl leading-[42px] md:text-5xl md:leading-[62px] font-semibold ">
            {heading}
          </p>
          <p className="text-gray-300">{subHeading}</p>
          <ul className="mt-4 space-y-2">
            {content.map((feature, index) => (
              <li
                key={index}
                onClick={() => handleFeatureClick(feature)}
                className={`text-lg cursor-pointer transition duration-300 ${
                  selectedFeature.title == feature.title
                    ? "font-semibold text-white border-b border-blue-500 pb-1 inline-block"
                    : "text-gray-500"
                }`}
              >
                {feature.title}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3 flex flex-col items-center">
          {selectedFeature.imageUrl && (
            <img
              src={selectedFeature.imageUrl}
              alt={selectedFeature.title}
              className="w-full h-auto transform"
            />
          )}
          <p className="text-white mt-4 text-lg">
            {selectedFeature.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SafetyFeature;
