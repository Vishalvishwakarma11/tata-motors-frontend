import React from "react";

const AtlasPlatform = ({ data, bgColor, textColor }) => {
  return (
    <div
      className="px-4 flex flex-col items-center text-center pt-10"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      {data?.topTitle && (
        <p
          className="text-center text-sm md:text-base font-light mb-1"
          style={{ color: data?.topTitleColor }}
        >
          {data?.topTitle}
        </p>
      )}
      {data?.heading && (
        <p className="text-3xl md:text-[39px] font-semibold text-center md:px-20 mb-4">
          {data?.heading}
        </p>
      )}
      {data?.subHeading && (
        <p
          className="mb-4 text-[18px] text-center font-light max-w-[812px] mx-auto"
          style={{ color: data?.subHeadingColor }}
        >
          {data?.subHeading}
        </p>
      )}
      <div className="w-full max-w-4xl px-4">
        {data?.imageUrl && !data?.videoUrl && (
          <img
            src={data?.imageUrl}
            alt={data?.imageAlt || "Atlas Platform"}
            className="w-full object-cover"
          />
        )}
        {data?.videoUrl && (
          <video
            src={data?.videoUrl}
            autoPlay
            loop
            muted
            className="w-full object-cover"
            aria-label={data?.videoAlt || "Atlas Platform Video"}
          />
        )}
      </div>
    </div>
  );
};

export default AtlasPlatform;
