import { useState, useRef, useEffect } from "react";

const Car360Viewer = ({ car360Images }) => {
  if (
    !car360Images ||
    !Array.isArray(car360Images) ||
    car360Images.length === 0
  ) {
    return (
      <div className="text-center text-red-500">
        No images provided for 360 viewer.
      </div>
    );
  }

  const totalImages = car360Images.length;
  const degreesPerImage = 360 / totalImages;
  const [rotation, setRotation] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const velocity = useRef(0);
  const animationFrame = useRef(null);

  useEffect(() => {
    car360Images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [car360Images]);

  const getCurrentImageIndex = () => {
    let index = Math.round(rotation / degreesPerImage) % totalImages;
    return index < 0 ? index + totalImages : index;
  };

  const updateRotation = (delta) => {
    setRotation((prev) => prev + delta);
  };

  const handleDragStart = (clientX) => {
    isDragging.current = true;
    startX.current = clientX;
    velocity.current = 0;
    cancelAnimationFrame(animationFrame.current);
  };

  const handleDragMove = (clientX) => {
    if (!isDragging.current) return;
    const diff = (clientX - startX.current) * 0.25;
    velocity.current = diff;
    updateRotation(-diff * degreesPerImage);
    startX.current = clientX;
  };

  const handleDragEnd = () => {
    isDragging.current = false;
    animateInertia();
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleMouseMove = (e) => {
    handleDragMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    handleDragMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  const animateInertia = () => {
    if (Math.abs(velocity.current) < 0.03) return;
    velocity.current *= 0.93;
    updateRotation(-velocity.current * degreesPerImage);
    animationFrame.current = requestAnimationFrame(animateInertia);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(animationFrame.current);
  }, []);

  return (
    <div className="w-full max-w-[90vw] max-h-[80vh]  mx-auto">
      <div
        className={`relative w-full overflow-hidden cursor-grab select-none touch-none ${
          isDragging.current ? "active:cursor-grabbing" : ""
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        aria-label="360-degree car viewer"
      >
        <img
          src={car360Images[getCurrentImageIndex()]}
          alt={`Car view ${getCurrentImageIndex() + 1} of ${totalImages}`}
          className={`w-full h-auto object-contain transition-all duration-[50ms] ease-in-out ${
            isDragging.current ? "opacity-95 scale-[1.02]" : ""
          }`}
          draggable="false"
        />
      </div>
    </div>
  );
};

export default Car360Viewer;
