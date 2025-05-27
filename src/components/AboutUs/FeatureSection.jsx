import React from "react";

const FeatureSection = ({ data }) => {
  return (
    <section className="w-full md:p-4 lg:px-10 py-5">
      <div className="mx-auto">
        {data.tiles.map((tile, index) => {
          if (tile.type == "text-image") {
            return (
              <div key={index} className="md:flex w-full">
                <div className="h-full md:w-[60%] pb-8 md:pr-8 md:pt-8 px-[14px]">
                  <p className="text-2xl lg:text-3xl font-bold text-gray-800 pb-2">
                    {tile.title}
                  </p>
                  <p className="text-gray-600 sm:text-base text-lg mt-2">
                    {tile.description}
                  </p>
                </div>
                <div className="md:w-2/5 h-full">
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          } else if (tile.type == "image-row") {
            return (
              <div key={index} className="flex w-full h-full object-cover">
                {tile.images.map((img, imgIndex) => (
                  <div
                    key={imgIndex}
                    className={`${imgIndex == 0 ? "w-[60%] h-full" : "w-2/5"}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            );
          }
          return null;
        })}
      </div>
    </section>
  );
};

export default FeatureSection;
