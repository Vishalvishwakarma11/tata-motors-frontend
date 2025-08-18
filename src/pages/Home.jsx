import { useEffect, useState } from "react";
import CarComponent from "../components/CarComponents/CarComponent";
import HeroBannerSlider from "../components/homeSlider/HeroBannerSlider";
import TestDriveCard from "../components/TestDriveCard/TestDriveCard";
import { slidesDesktop, slidesMobile, testDriveCard } from "../utils/home/home";
import { useDispatch } from "react-redux";
import { isLoading } from "../redux/slices/commonSlice";
import { generateNexonCarsData } from "../utils/Ice/nexon/overview";
import { generateTiagoCarsData } from "../utils/Ice/tiago/overview";
import { generatePunchCarsData } from "../utils/Ice/punch/overview";
import { generateNexonEvCarsData } from "../utils/ev/nexon.ev/overview";
import { generateTiagoevCarsData } from "../utils/ev/tiago.ev/overview";
import { generatePunchEvCarsData } from "../utils/ev/punch.ev/overview";

const Home = () => {
  const dispatch = useDispatch();
  const [carData, setCarData] = useState({
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
  });

  const carConfigs = [
    { index: 0, isRight: false },
    { index: 1, isRight: true },
    { index: 2, isRight: false },
    { index: 3, isRight: true },
    { index: 4, isRight: false },
    { index: 5, isRight: true },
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
          console.log(data, "evdata");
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

    fetchCarData(generateNexonCarsData, 0, "generateNexonCarsData");
    fetchCarData(generateNexonEvCarsData, 1, "generateNexonEvCarsData");
    fetchCarData(generateTiagoCarsData, 2, "generateTiagoCarsData");
    fetchCarData(generateTiagoevCarsData, 3, "generatetiagoevCarsData");
    fetchCarData(generatePunchCarsData, 4, "generatePunchCarsData");
    fetchCarData(generatePunchEvCarsData, 5, "generatePunchEvCarsData");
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
