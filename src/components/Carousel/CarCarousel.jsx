import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const CarCarousel = ({ slides, isRight = true, isDarkBg = false }) => {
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
      <div className="w-full md:w-1/2 h-full relative">
        {currentSlide && (
          <AnimatePresence mode="wait">
            {currentSlide.videoUrl ? (
              <motion.video
                key={currentSlide.videoUrl}
                src={currentSlide.videoUrl}
                alt={currentSlide.title}
                className="w-full object-contain"
                controls={false}
                autoPlay
                muted
                loop
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
              />
            ) : (
              <motion.img
                key={currentSlide.imageUrl}
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                className="w-full object-contain"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </AnimatePresence>
        )}
      </div>
      <div className="w-full md:w-1/2 py-6 md:px-6 flex flex-col justify-between text-center md:text-left ">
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
                  className={`not-italic font-semibold leading-[34px] text-[28px] md:text-[36px] md:leading-[44px]  
                     ${isDarkBg ? "text-white" : "text-[#383737]"}`}
                >
                  {slides[index].title}
                </p>
                <p
                  className={`font-light text-[18px] 
                     mt-2 ${isDarkBg ? "text-gray-300" : "text-[#383737]"}`}
                >
                  {slides[index].description}
                </p>
              </motion.div>
            </AnimatePresence>
          )}
          {slides.length > 1 && (
            <div className="flex items-center justify-center md:justify-start mt-8 md:mt-12 space-x-4">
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

export default CarCarousel;
