import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const VideoCarCarousel = ({ slides, isRight = true, isDarkBg = false }) => {
  const [index, setIndex] = useState(0);

  const currentSlide = slides && slides[index];

  const nextSlide = () => {
    setIndex((prev) => (prev == slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev == 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div
      className={`relative w-full flex flex-col md:flex-row ${
        isRight && "md:flex-row-reverse"
      } items-center justify-between`}
    >
      <div className="w-full md:w-1/2 flex justify-center relative">
        {currentSlide && (
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[index].videoUrl}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <video
                key={slides[index].videoUrl}
                src={slides[index].videoUrl}
                controls={false}
                autoPlay
                muted
                loop
                playsInline
                className="w-full object-contain"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <div className="w-full md:w-1/2 py-10 px-4 flex flex-col justify-between text-center md:text-left md:pt-[40px] md:pr-[114px] md:pb-[40px] md:pl-[50px]">
        <div>
          {currentSlide && (
            <AnimatePresence mode="wait">
              <motion.div
                key={slides[index].title}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
              >
                <p
                  className={`font-semibold leading-[34px] text-[28px] md:text-[36px] md:leading-[44px]${
                    isDarkBg ? "text-white" : "text-gray-900"
                  }`}
                >
                  {currentSlide.title || "Missing Title"}
                </p>
                <p
                  className={`mt-2 text-base md:text-lg ${
                    isDarkBg ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {currentSlide.description || "Missing Description"}
                </p>
              </motion.div>
            </AnimatePresence>
          )}
          {slides.length > 1 && (
            <div className="absolute bottom-6 flex items-center justify-center md:justify-start mt-8 md:mt-12 space-x-4">
              <button onClick={prevSlide} className="p-2">
                <ArrowLeft size={24} />
              </button>
              <span
                className={`text-lg ${
                  isDarkBg ? "text-white" : "text-gray-700"
                }`}
              >
                {index + 1} / {slides.length}
              </span>
              <button onClick={nextSlide} className="p-2">
                <ArrowRight size={24} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCarCarousel;
