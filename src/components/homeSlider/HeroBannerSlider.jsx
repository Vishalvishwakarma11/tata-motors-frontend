import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import { Link } from "react-router-dom";

const HeroBannerSlider = ({
  slidesDesktop,
  slidesMobile,
  autoSlide = true,
  interval = 5000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slides, setSlides] = useState(slidesDesktop);
  const [playerHeight, setPlayerHeight] = useState("auto");
  const imageRef = useRef(null);
  const intervalRef = useRef(null);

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
      prevIndex == 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex == slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    if (autoSlide && slides.length > 1) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
      }, interval);
    }

    return () => clearInterval(intervalRef.current);
  }, [slides, autoSlide, interval]);

  const isVideoUrl = (url) =>
    typeof url == "string" &&
    (url.endsWith(".mp4") || ReactPlayer.canPlay(url));

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {isVideoUrl(currentSlide.image) ? (
        <ReactPlayer
          url={currentSlide.image}
          width="100%"
          height={playerHeight}
          playing
          muted
          loop
          controls={false}
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div className="relative w-full">
          <img
            ref={imageRef}
            src={currentSlide.image}
            alt={currentSlide.title || "Slide"}
            className="w-full object-cover"
          />
        </div>
      )}

      {(currentSlide.title ||
        currentSlide.price ||
        currentSlide.description) && (
        <div className="absolute lg:bottom-16 lg:left-16 bottom-10 left-10 bg-black bg-opacity-60 text-white lg:p-6 p-4 max-w-2xl hidden md:block">
          {currentSlide.title && (
            <p className="lg:text-4xl text-2xl font-bold">
              {currentSlide.title}
            </p>
          )}
          {currentSlide.price && (
            <p className="lg:text-xl text-lg">{currentSlide.price}</p>
          )}

          {currentSlide.description && (
            <p className="lg:text-base text-sm">{currentSlide.description}</p>
          )}
          {currentSlide.url && (
            <Link
              className="mt-4 inline-block font-medium"
              to={currentSlide.url}
            >
              Learn More →
            </Link>
          )}
          <p className="lg:text-[10px] text-[8px]">
            *Price Does not include insurance
          </p>
        </div>
      )}

      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-6 md:left-12 top-1/2 
                    -translate-y-1/2 transform bg-gray-800 bg-opacity-50 text-white 
                    p-2 sm:p-3 md:p-4 rounded-full hover:bg-opacity-75 transition-all duration-300"
          >
            <ArrowLeft size={25} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-6 md:right-12 top-1/2 
                    -translate-y-1/2 transform bg-gray-800 bg-opacity-50 text-white 
                    p-2 sm:p-3 md:p-4 rounded-full hover:bg-opacity-75 transition-all duration-300"
          >
            <ArrowRight size={25} />
          </button>
        </>
      )}
    </div>
  );
};

export default HeroBannerSlider;
