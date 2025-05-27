import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DealerFinder from "../../components/DealerFinder/DealerFinder";
import HeroBanner from "../../components/homeSlider/Herobanner";
import KnowMore from "../../components/knowmore/KnowMore";
import NotFound from "../../components/notFound/NotFound";
import FilterComponent from "../../components/Price/PriceFilter";
import PriceTopSection from "../../components/Price/PriceTopSection";
import Accordion from "../../components/Price/VariantPriceAccordion";
import TestDriveCard from "../../components/TestDriveCard/TestDriveCard";
import useProductData from "../../utils/useProductData";
import { fetchOptionList, fetchPrices } from "../../redux/slices/priceSlice";

const PricePage = () => {
  const dispatch = useDispatch();
  const { data, isValid, productName } = useProductData("price");
  const { productDetails, loading, error, filters } = useSelector(
    (state) => state.price
  );
  const { fuelTypes, transmissionTypes, editions } = filters || {};

  useEffect(() => {
    const fetchData = async () => {
      if (!productName) return;
      try {
        await dispatch(fetchOptionList({ modelName: productName })).unwrap();
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [dispatch, productName]);

  useEffect(() => {
    const fetchData = async () => {
      if (!productName) return;
      try {
        if (
          fuelTypes?.[0]?.id &&
          transmissionTypes?.[0]?.id &&
          editions?.[0]?.id
        ) {
          await dispatch(
            fetchPrices({
              modelName: productName,
              fuelTypes: fuelTypes[0].id,
              transmissionTypes: transmissionTypes[0].id,
              editions: editions[0].id,
            })
          ).unwrap();
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [dispatch, productName, fuelTypes, transmissionTypes, editions]);

  if (!isValid) return <NotFound />;

  return (
    <div>
      {data?.heroBanner && <HeroBanner data={data.heroBanner} />}

      {/* <section className="city-selection max-w-[1270px] pt-[40px] mx-auto">
        <PriceTopSection />
      </section> */}

      <section className="bg-[#F8F8F8] pt-[40px]">
        <div className="max-w-[1270px] mx-auto flex flex-col md:flex-row pb-10 justify-between gap-8 px-4">
          {filters && (
            <div className="md:w-1/3">
              <FilterComponent
                key={filters}
                items={filters}
                productName={productName}
              />
            </div>
          )}
          <div className="md:w-2/3">
            <Accordion
              items={productDetails}
              loading={loading}
              error={error}
              productName={productName}
            />
          </div>
        </div>
      </section>

      {data?.knowMoreImg && (
        <section className="test-drive-section px-4 pt-[40px]">
          <KnowMore img={data.knowMoreImg} />
        </section>
      )}

      {data?.testDrive2 && (
        <section className="test-drive-section px-4 pt-[40px]">
          <DealerFinder data={data.testDrive2} />
        </section>
      )}

      {data?.compareCard && (
        <section className="test-drive-section px-4 pt-[40px]">
          <TestDriveCard data={data.compareCard} isRight />
        </section>
      )}

      <section className="note-section max-w-[1270px] mx-auto">
        <p className="text-lg text-[#7a8084] md:py-20 py-16 px-4 font-light">
          * Prices indicated are Ex-showroom prices. Prices are subject to
          change without prior information at the discretion of Tata Motors.
          Contact your nearest Tata Motors dealer for exact prices.
          <br /> <br />
          ** Estimated EMI calculated based on an 84-month term with a 9%
          interest rate.
          <br /> <br />
          *** Offers are subject to change without prior information at the
          discretion of Tata Motors. Contact your nearest Tata Motors dealer for
          offer details.
        </p>
      </section>
    </div>
  );
};

export default PricePage;
