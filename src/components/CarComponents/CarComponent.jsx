import CarCard from "./CarCard";
import CarDisplay from "./CarDisplay";

const CarComponent = ({
  isRight = false,
  bookBtn = false,
  carData,
  isFeatureImg = true,
}) => {
  return (
    <div className="">
      <div
        className={` w-full flex md:justify-between md:flex-nowrap flex-col-reverse ${
          isRight && "md:flex-row-reverse"
        } md:flex-row mx-auto `}
      >
        <CarCard carData={carData} bookBtn={bookBtn} isRight={isRight} />
        <div className="md:hidden block">
          {isFeatureImg && carData?.featureImg && (
            <div className={`flex h-[250px] ${isRight && "flex-row-reverse"}`}>
              <div className="md:w-[65%] w-1/2 h-full">
                <img
                  src={carData?.featureImg?.prod_2}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-[35%] w-1/2 h-full">
                <img
                  src={carData?.featureImg?.prod_1}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
        <CarDisplay carImages={carData?.carColors} isRight={isRight} />
      </div>
      <div className="hidden md:block">
        {isFeatureImg && carData?.featureImg && (
          <div className={`flex h-[250px] ${isRight && "flex-row-reverse"}`}>
            <div className="md:w-[65%] w-1/2 h-full">
              <img
                src={carData?.featureImg?.prod_2}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-[35%] w-1/2 h-full">
              <img
                src={carData?.featureImg?.prod_1}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarComponent;
