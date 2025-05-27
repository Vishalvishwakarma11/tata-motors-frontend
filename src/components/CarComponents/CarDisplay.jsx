import { useEffect, useState, useCallback } from "react";
import { isLightColor } from "../../utils/constant";
import { TbView360Number } from "react-icons/tb";
import Car360Viewer from "../360degreecar/Car360Viewer";

const CarDisplay = ({ carImages, isRight }) => {
  const [currentCarImage, setCurrentCarImage] = useState(
    carImages[0]?.imageUrl
  );
  const [selectedColor, setSelectedColor] = useState(carImages[0]?.color);
  const [fadeIn, setFadeIn] = useState(true);
  const [gradientAngle, setGradientAngle] = useState(
    window.innerWidth < 768 ? "0deg" : isRight ? "270deg" : "90deg"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (carImages && carImages.length > 0) {
      setCurrentCarImage(carImages[0].imageUrl);
      setSelectedColor(carImages[0].color);
      setFadeIn(true);
    }
  }, [carImages]);

  useEffect(() => {
    const handleResize = () => {
      setGradientAngle(
        window.innerWidth < 768 ? "0deg" : isRight ? "270deg" : "90deg"
      );
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isRight]);

  const handleColorChange = useCallback(
    (color, imageUrl) => {
      if (selectedColor === color) return;
      setFadeIn(false);
      setTimeout(() => {
        setCurrentCarImage(imageUrl);
        setSelectedColor(color);
        setFadeIn(true);
      }, 300);
    },
    [selectedColor]
  );

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div
      className="flex items-center justify-center md:max-w-[35%] md:w-[35%] relative"
      style={{
        background:
          window.innerWidth < 768
            ? `linear-gradient(${gradientAngle}, transparent 35%, ${selectedColor} 35%)`
            : selectedColor,
      }}
    >
      <div
        className={`relative ${!isRight && "md:-ml-[40%]"} ${
          isRight && "md:-mr-[40%]"
        }`}
      >
        {currentCarImage && (
          <img
            src={currentCarImage}
            alt="Car Display"
            className={`h-auto max-h-[400px] object-contain transition-opacity duration-500 ${
              fadeIn ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {carImages && carImages.length > 0 && (
          <div className="absolute md:bottom-0 bottom-5 left-1/2 -translate-x-1/2 flex space-x-4">
            {carImages.map((car, index) => (
              <button
                key={index}
                className={`w-4 grid place-items-center h-4 md:w-5 md:h-5 rounded-full border cursor-pointer transition-transform border-black`}
                style={{ backgroundColor: car.color }}
                onClick={() => handleColorChange(car.color, car.imageUrl)}
              >
                {selectedColor === car.color && (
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
      <TbView360Number
        onClick={handleOpenModal}
        className={`absolute text-5xl rounded-full text-white top-6 cursor-pointer ${
          isRight && window.innerWidth > 768 ? "left-6" : "right-6"
        } bg-[#0000004d] p-2`}
      />

      {isModalOpen && (
        <div className="fixed inset-0 md:p-4 p-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div
            className="bg-white grid place-items-center md:block p-4 md:h-auto h-full md:rounded-lg max-w-[1080px] w-full relative"
            // style={{
            //   background:
            //     window.innerWidth > 768
            //       ? `linear-gradient(${gradientAngle}, white 50%, ${selectedColor} 50%)`
            //       : selectedColor,
            // }}
          >
            <button
              className="absolute top-4 right-4 z-20 text-black font-bold"
              onClick={handleCloseModal}
            >
              ✕
            </button>
            <div className="flex flex-col items-center gap-14">
              {carImages.find((car) => car.color === selectedColor)
                ?.view360Images?.length > 0 ? (
                <Car360Viewer
                  car360Images={
                    carImages.find((car) => car.color === selectedColor)
                      .view360Images
                  }
                />
              ) : (
                <p>No 360-degree images available for this color.</p>
              )}

              <div className="flex space-x-4">
                {carImages.map((car, index) => (
                  <button
                    key={index}
                    className={`w-4 grid place-items-center h-4 md:w-5 md:h-5 rounded-full border cursor-pointer transition-transform border-black`}
                    style={{ backgroundColor: car.color }}
                    onClick={() => handleColorChange(car.color, car.imageUrl)}
                  >
                    {selectedColor === car.color && (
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarDisplay;
