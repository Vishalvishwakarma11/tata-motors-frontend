import { useEffect, useRef, useState } from "react";
import { isLightColor } from "../../utils/constant";

const CarCompareComp = ({ productName, title, carImages, onHeightChange }) => {
  const [currentCarImage, setCurrentCarImage] = useState(
    carImages[0]?.imageUrl
  );
  const [selectedColor, setSelectedColor] = useState(carImages[0]?.color);
  const [fadeIn, setFadeIn] = useState(true);
  const divRef = useRef(null);

  useEffect(() => {
    const updateHeight = () => {
      if (divRef.current) {
        const height = divRef.current.offsetHeight;
        onHeightChange?.(height);
      }
    };

    updateHeight();

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [carImages, selectedColor, onHeightChange]);

  useEffect(() => {
    if (carImages && carImages.length > 0) {
      setCurrentCarImage(carImages[0].imageUrl);
      setSelectedColor(carImages[0].color);
      setFadeIn(true);
    }
  }, [carImages]);

  const handleColorChange = (color, imageUrl) => {
    if (selectedColor == color) return;
    setFadeIn(false);
    setTimeout(() => {
      setCurrentCarImage(imageUrl);
      setSelectedColor(color);
      setFadeIn(true);
    }, 300);
  };

  return (
    <div
      ref={divRef}
      className="w-full"
      style={{
        background: `linear-gradient(0deg, transparent 35%, ${selectedColor} 35%)`,
      }}
    >
      <div className={`py-6 `}>
        <p
          className={`mb-1 text-base ${
            isLightColor(selectedColor) ? "text-black" : "text-white"
          }`}
        >
          Tata
        </p>
        <p
          className={`text-4xl md:text-5xl font-bold ${
            isLightColor(selectedColor) ? "text-black" : "text-white"
          }`}
        >
          {title}
        </p>
      </div>
      <div className={`relative`}>
        {currentCarImage && (
          <img
            src={currentCarImage}
            alt="Car Display"
            className={`h-auto object-contain transition-opacity duration-500 md:max-w-[80%] mx-auto ${
              fadeIn ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {carImages && carImages.length > 0 && (
          <div className="flex gap-x-5 gap-y-2 flex-wrap justify-center items-center m-4 mt-0">
            {carImages.map((car, index) => (
              <button
                key={index}
                className={`w-4 grid place-items-center h-4 md:w-5 md:h-5 rounded-full border cursor-pointer transition-transform ${
                  selectedColor == car.color ? "border-black " : "border-white "
                }`}
                style={{ backgroundColor: car.color }}
                onClick={() => handleColorChange(car.color, car.imageUrl)}
              >
                {selectedColor == car.color && (
                  <span
                    className={`text-[10px] ${
                      isLightColor(car.color) ? "text-black" : "text-white"
                    }`}
                  >
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCompareComp;
