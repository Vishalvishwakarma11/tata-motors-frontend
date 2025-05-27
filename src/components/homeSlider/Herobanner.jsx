import { useState, useEffect } from "react";
const HeroBanner = ({ data }) => {
  const { title, subtitle, imageMobile, imageDesktop } = data;
  const [imageSrc, setImageSrc] = useState(imageMobile);

  useEffect(() => {
    const updateImageSrc = () => {
      setImageSrc(window.innerWidth >= 768 ? imageDesktop : imageMobile);
    };

    updateImageSrc();
    window.addEventListener("resize", updateImageSrc);
    return () => window.removeEventListener("resize", updateImageSrc);
  }, [data]);

  return (
    <div className="relative w-full flex items-end justify-start bg-gradient-to-r from-orange-200 to-gray-300 overflow-hidden">
      <img src={imageSrc} alt={title} className="w-full object-cover" />
      <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 text-white z-10">
        <p className="text-lg md:text-xl font-light">{subtitle}</p>
        <p className="text-3xl md:text-6xl font-bold">{title}</p>
      </div>
    </div>
  );
};

export default HeroBanner;
