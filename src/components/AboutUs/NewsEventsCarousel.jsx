import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";

const NewsEventsCarousel = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const items = [
    {
      title: "Bharat Mobility Global Expo 2024",
      category: "Events",
      image:
        "../src/assets/images/brand-story/news-events/curvv-5-1022x555-new.webp",
      link: "#",
    },
    {
      title: "Tata Motors launches new avatars of Harrier",
      category: "News",
      image: "../src/assets/images/brand-story/news-events/image-1.webp",
      link: "#",
    },
    {
      title: "Bharat Mobility Global Expo 2024",
      category: "Events",
      image:
        "../src/assets/images/brand-story/news-events/curvv-5-1022x555-new.webp",
      link: "#",
    },
    {
      title: "Tata Motors launches new avatars of Harrier",
      category: "News",
      image: "../src/assets/images/brand-story/news-events/image-1.webp",
      link: "#",
    },
  ];

  const slidesToShow = Math.min(
    items.length,
    window.innerWidth < 640 ? 1 : window.innerWidth < 1080 ? 2 : 3
  );
  const totalSlides = items.length - slidesToShow;
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    onInit: () => setCurrentSlide(0),
    afterChange: (index) => setCurrentSlide(index),
  };

  return (
    <section className="w-full md:p-6 p-2 lg:px-10 py-5">
      <div className="mx-auto">
        <div className="flex justify-between items-center">
          <p className="text-[#383737] text-4xl font-[600]">News & Events</p>
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={() => sliderRef.current.slickPrev()}
              disabled={currentSlide === 0}
              className={`p-2 border ${
                currentSlide === 0
                  ? "border-gray-300 text-gray-400 cursor-not-allowed"
                  : "border-blue-300 text-blue-600 hover:bg-blue-200"
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => sliderRef.current.slickNext()}
              disabled={currentSlide >= totalSlides}
              className={`p-2 border ${
                currentSlide >= totalSlides
                  ? "border-gray-300 text-gray-400 cursor-not-allowed"
                  : "border-blue-300 text-blue-600 hover:bg-blue-200"
              }`}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="text-left mt-1">
          <Link
            to="/news-events"
            className="text-[#307fe2] pr-2 text-[15px] font-normal leading-[17.6px] tracking-[0.64px] flex items-center gap-2"
          >
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="w-full flex justify-start">
          <Slider ref={sliderRef} {...settings} className="mt-4 w-full">
            {items.map((item, index) => (
              <div key={index} className="p-2 h-full">
                <div className="border-none overflow-hidden flex flex-col h-full min-h-[400px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[280px] object-cover"
                  />
                  <div className="py-4 flex flex-col flex-grow min-h-[120px]">
                    <p className="text-gray-600 text-[14px] font-semibold uppercase tracking-wide">
                      {item.category}
                    </p>
                    <p className="text-[20px] font-semibold leading-[28px] flex-grow mt-2">
                      {item.title}
                    </p>
                    <div className="mt-auto">
                      <Link
                        to="/article"
                        className="text-[#307fe2] pr-2 text-[15px] font-normal leading-[17.6px] tracking-[0.64px] flex items-center gap-2"
                      >
                        Read More <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsCarousel;
