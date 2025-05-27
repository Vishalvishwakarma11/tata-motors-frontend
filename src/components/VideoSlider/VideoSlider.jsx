import React, { useState } from "react";
import ReactPlayer from "react-player";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

const VideoSlider = ({
  topTitle,
  title,
  description,
  videoUrls = [],
  titleColor,
}) => {
  const validVideoUrls = videoUrls.filter(
    (url) => typeof url == "string" && url.trim().length > 0
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const isMultipleVideos = validVideoUrls.length > 1;

  const prevVideo = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex == 0 ? validVideoUrls.length - 1 : prevIndex - 1
    );
  };

  const nextVideo = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex == validVideoUrls.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (validVideoUrls.length == 0) return null;

  return (
    <div className="max-w-[1270px] px-4 mx-auto w-full relative">
      {topTitle && (
        <p className="text-center text-sm md:text-base font-light text-[#7A8084] mb-2">
          {topTitle}
        </p>
      )}
      {title && (
        <p
          className={`text-3xl md:text-[39px] font-semibold text-center md:px-20 mb-4 ${titleColor}`}
        >
          {title}
        </p>
      )}
      {description && (
        <p className="mb-4 text-[18px] text-[#7A8084] text-center font-light max-w-[812px] mx-auto">
          {description}
        </p>
      )}

      <div className="relative w-full aspect-video mt-6">
        <ReactPlayer
          key={currentIndex}
          url={validVideoUrls[currentIndex]}
          controls={false}
          width="100%"
          height="100%"
          playing={true}
          loop={true}
          muted={true}
        />

        {isMultipleVideos && (
          <>
            <button
              onClick={prevVideo}
              className="absolute left-2 sm:left-6 md:left-12 top-1/2 
                -translate-y-1/2 transform bg-gray-800 bg-opacity-50 text-white 
                p-2 sm:p-3 md:p-4 rounded-full hover:bg-opacity-75 transition-all duration-300"
            >
              <ChevronLeftIcon className="w-6 h-6 sm:w-4 sm:h-4 md:w-4 md:h-4" />
            </button>

            <button
              onClick={nextVideo}
              className="absolute right-2 sm:right-6 md:right-12 top-1/2 
                -translate-y-1/2 transform bg-gray-800 bg-opacity-50 text-white 
                p-2 sm:p-3 md:p-4 rounded-full hover:bg-opacity-75 transition-all duration-300"
            >
              <ChevronRightIcon className="w-6 h-6 sm:w-4 sm:h-4 md:w-4 md:h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VideoSlider;
