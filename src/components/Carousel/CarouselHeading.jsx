const CarouselHeading = ({ topTitle, heading, subHeading }) => {
  return (
    <div className="text-center max-w-[1270px] mx-auto">
      {topTitle && (
        <p className="text-center text-sm md:text-base font-light text-[#7A8084] mb-1">
          {topTitle}
        </p>
      )}
      {heading && (
        <p className="text-3xl md:text-[39px] font-semibold text-center md:px-20 mb-4">
          {heading}
        </p>
      )}
      {subHeading && (
        <p className="mb-4 text-[18px] text-[#7A8084] text-center font-light max-w-[812px] mx-auto">
          {subHeading}
        </p>
      )}
    </div>
  );
};

export default CarouselHeading;
