import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import CarComponent from "../components/CarComponents/CarComponent";
import HeroBannerSlider from "../components/homeSlider/HeroBannerSlider";
import TestDriveCard from "../components/TestDriveCard/TestDriveCard";
import { isLoading } from "../redux/slices/commonSlice";
import { generateNexonEvCarsData } from "../utils/ev/nexon.ev/overview";
import { generatePunchEvCarsData } from "../utils/ev/punch.ev/overview";
import { generateTiagoevCarsData } from "../utils/ev/tiago.ev/overview";
import { slidesDesktop, slidesMobile, testDriveCard } from "../utils/home/home";

const Home = () => {
  const dispatch = useDispatch();
  const [carData, setCarData] = useState({
    0: null,
    1: null,
    2: null,
  });

  const carConfigs = [
    { index: 0, isRight: false },
    { index: 1, isRight: true },
    { index: 2, isRight: false },
  ];

  useEffect(() => {
    const fetchCarData = async (generateFunction, index, timerLabel) => {
      try {
        dispatch(isLoading(true));
        console.time(timerLabel);
        const data = await generateFunction().catch((error) => {
          console.error(`Failed to generate data for ${timerLabel}:`, error);
          return null;
        });
        console.timeEnd(timerLabel);

        if (timerLabel == "generateNexonEvCarsData") {
          // console.log(data, "evdata");
        }

        if (data) {
          setCarData((prev) => ({
            ...prev,
            [index]: data,
          }));
        }
        dispatch(isLoading(false));
      } catch (error) {
        dispatch(isLoading(false));
        console.error(`Failed to fetch car data for ${timerLabel}:`, error);
      }
    };

    fetchCarData(generateNexonEvCarsData, 0, "generateNexonEvCarsData");
    fetchCarData(generateTiagoevCarsData, 1, "generatetiagoevCarsData");
    fetchCarData(generatePunchEvCarsData, 2, "generatePunchEvCarsData");
  }, []);

  return (
    <div className="home-container -mt-20">
      <section className="hero-section">
        <HeroBannerSlider
          slidesDesktop={slidesDesktop}
          slidesMobile={slidesMobile}
        />
      </section>

      <section className="car-showcase max-w-[1270px] mx-auto px-4">
        {carConfigs.map(({ index, isRight }) =>
          carData[index] ? (
            <div className="pt-[40px]" key={index}>
              <CarComponent carData={carData[index]} isRight={isRight} />
            </div>
          ) : null
        )}
      </section>

      <section className="test-drive-section px-4">
        <TestDriveCard data={testDriveCard} />
      </section>
      <section className="note-section max-w-[1270px] mx-auto">
        <p className="text-lg text-[#7a8084] md:py-20 py-16 px-4">
          * Prices indicated are Ex-showroom prices. Prices are subject to
          change without prior information at the discretion of Tata Motors.
          Contact your nearest Tata Motors dealer for exact prices.
        </p>
      </section>
    </div>
  );
};

export default Home;
