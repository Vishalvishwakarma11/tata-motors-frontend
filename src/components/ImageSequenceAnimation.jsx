import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

const SequenceAnimation = ({
  basePath,
  color,
  imageCount,
  frameDelay,
  fileExtension,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagePaths, setImagePaths] = useState([]);
  const [firstImage, setFirstImage] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [error, setError] = useState("");

  const generateImagePaths = () =>
    Array.from(
      { length: imageCount },
      (_, i) => `${basePath}/${color}-${i}${fileExtension}`
    );

  const loadImages = async () => {
    const paths = generateImagePaths();
    let loadedCount = 0;

    setFirstImage(paths[0]);

    const images = await Promise.all(
      paths.map(async (src, index) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            loadedCount += 1;
            if (loadedCount === imageCount) {
              setImagesLoaded(true);
            }
            resolve(src);
          };
          img.onerror = () => {
            console.error(
              `Failed to load ${color}-${index}${fileExtension}: ${src}`
            );
            setError((prev) =>
              prev
                ? `${prev}, ${color}-${index}${fileExtension}`
                : `Failed to load: ${color}-${index}${fileExtension}`
            );
            loadedCount += 1;
            if (loadedCount === imageCount) {
              setImagesLoaded(true);
            }
            resolve(null);
          };
        });
      })
    );

    const validImages = images.filter((img) => img !== null);
    if (validImages.length !== imageCount) {
      setError((prev) =>
        prev
          ? `${prev}. Loaded ${validImages.length} of ${imageCount} images.`
          : `Loaded ${validImages.length} of ${imageCount} images.`
      );
    }
    setImagePaths(validImages);
  };

  useEffect(() => {
    loadImages();
  }, [basePath, color, imageCount, fileExtension]);

  useEffect(() => {
    if (!imagesLoaded || imagePaths.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imagePaths.length);
    }, frameDelay);

    return () => clearInterval(interval);
  }, [imagesLoaded, imagePaths, frameDelay]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {!imagesLoaded ? (
        <div className="flex flex-col items-center text-xl font-semibold text-gray-600">
          <svg className="animate-spin h-5 w-5 mb-2" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            />
          </svg>
          Loading images...
          {firstImage && (
            <img
              src={firstImage}
              alt="First frame"
              className="mt-4 max-w-[500px] h-auto "
            />
          )}
        </div>
      ) : (
        <>
          {imagePaths.length > 0 ? (
            <img
              src={imagePaths[currentImageIndex]}
              alt={`Frame ${currentImageIndex + 1}`}
              className="max-w-full h-auto "
            />
          ) : (
            <p className="text-red-500">No images available to display.</p>
          )}
        </>
      )}
    </div>
  );
};

SequenceAnimation.propTypes = {
  basePath: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  imageCount: PropTypes.number.isRequired,
  frameDelay: PropTypes.number,
  fileExtension: PropTypes.string,
};

SequenceAnimation.defaultProps = {
  frameDelay: 100,
  fileExtension: ".avif",
};

export default SequenceAnimation;

//how to use

// {
//   <SequenceAnimation
//     basePath="/src/assets/images/view360/curvv/daytona-grey"
//     color="DaytonaGrey"
//     imageCount={36}
//     frameDelay={300}
//     fileExtension=".avif"
//   />;
// }
