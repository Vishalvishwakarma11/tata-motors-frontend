import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ReactPlayer from "react-player";

const ProductVideoSlider = ({
  slidesDesktop,
  slidesMobile,
  topTitle,
  title,
  description,
  topTitleColor,
  titleColor,
  descriptionColor,
  bgColor,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slides, setSlides] = useState(slidesDesktop);
  const [playerHeight, setPlayerHeight] = useState("auto");
  const imageRef = useRef(null);

  useEffect(() => {
    const updateSlides = () => {
      const newSlides = window.innerWidth < 768 ? slidesMobile : slidesDesktop;
      setSlides(newSlides);
      setCurrentIndex(0);
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, [slidesDesktop, slidesMobile]);

  useEffect(() => {
    const updateHeight = () => {
      if (imageRef.current) {
        const height = imageRef.current.offsetHeight;
        setPlayerHeight(`${height}px`);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    if (imageRef.current) {
      imageRef.current.addEventListener("load", updateHeight);
    }

    return () => {
      window.removeEventListener("resize", updateHeight);
      if (imageRef.current) {
        imageRef.current.removeEventListener("load", updateHeight);
      }
    };
  }, [currentIndex, slides]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const isVideoUrl = (url) =>
    typeof url === "string" &&
    (url.endsWith(".mp4") || ReactPlayer.canPlay(url));

  const currentSlide = slides?.[currentIndex] || {};

  return (
    <div className={`relative w-full overflow-visible pb-8 pt-10 ${bgColor}`}>
      <div className="max-w-[1270px] px-4 mx-auto w-full relative z-10">
        {topTitle && (
          <p
            className={`text-center text-sm md:text-base font-light mb-2 ${topTitleColor}`}
          >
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
          <p
            className={`mb-6 text-[18px] text-center font-light max-w-[812px] mx-auto ${descriptionColor}`}
          >
            {description}
          </p>
        )}
      </div>

      <div className="relative w-full max-w-[1000px] mx-auto px-4">
        {currentSlide.imageUrl ? (
          isVideoUrl(currentSlide.imageUrl) ? (
            <ReactPlayer
              url={currentSlide.imageUrl}
              width="100%"
              height={playerHeight}
              playing
              muted
              loop
              controls={false}
              style={{ objectFit: "cover" }}
            />
          ) : (
            <img
              ref={imageRef}
              src={currentSlide.imageUrl}
              alt={currentSlide.title || "Slide"}
              className="w-full object-cover"
            />
          )
        ) : null}

        {slides.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 
                 bg-opacity-50 text-black p-2 sm:p-8 md:p-8 lg:p-1 
                rounded-full hover:bg-opacity-75 transition-all duration-300 z-10"
            >
              <ArrowLeft size={20} className="sm:size-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 
                 bg-opacity-50 text-black p-2 sm:p-8 md:p-8 lg:p-1 
                rounded-full hover:bg-opacity-75 transition-all duration-300 z-10"
            >
              <ArrowRight size={20} className="sm:size-6" />
            </button>
          </>
        )}
      </div>

      {(currentSlide.title ||
        currentSlide.price ||
        currentSlide.description) && (
        <div className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10 md:bottom-16 md:left-16 bg-black bg-opacity-60 text-white p-4 sm:p-6 max-w-2xl hidden md:block">
          {currentSlide.price && (
            <p className="lg:text-2xl text-xl">{currentSlide.price}</p>
          )}
          {currentSlide.title && (
            <p className="lg:text-6xl text-4xl font-bold">
              {currentSlide.title}
            </p>
          )}
          {currentSlide.description && (
            <p className="lg:text-lg text-md">{currentSlide.description}</p>
          )}
          {currentSlide.url && (
            <Link
              className="mt-4 inline-block font-medium underline"
              to={currentSlide.url}
            >
              Learn More →
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductVideoSlider;
