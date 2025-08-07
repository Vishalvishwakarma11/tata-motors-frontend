import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DealerFinder from "../../components/DealerFinder/DealerFinder";
import HeroBanner from "../../components/homeSlider/Herobanner";
import NotFound from "../../components/notFound/NotFound";
import SpecificationsFeaturesTabs from "../../components/SpecificationsTable/SpecificationsFeaturesTabs";
import TestDriveCard from "../../components/TestDriveCard/TestDriveCard";
import { fetchCarModelsVersionSpecs } from "../../redux/slices/carModelsSlice";
import useProductData, { parseProductName } from "../../utils/useProductData";
import { useParams } from "react-router-dom";

const SpecsPage = () => {
  const dispatch = useDispatch();
  const { data, isValid } = useProductData("specs");
  const { productName } = useParams();
  const { modelName, modelType } = parseProductName(productName);
  const [numColumns, setNumColumns] = useState(2);

  const modelsVersionList = useSelector(
    (state) => state.models.modelsVersionListSpecs
  );
  const updateNumColumns = () => {
    setNumColumns(window.innerWidth > 678 ? 2 : 1);
  };
  useEffect(() => {
    updateNumColumns();
    window.addEventListener("resize", updateNumColumns);
    return () => window.removeEventListener("resize", updateNumColumns);
  }, []);

  useEffect(() => {
    if (modelName) {
      dispatch(
        fetchCarModelsVersionSpecs({
          modelName,
          modelType,
        })
      );
    }
  }, [dispatch, modelName, modelType]);

  if (!isValid) return <NotFound />;
  return (
    <div className="">
      {data?.heroBanner && isValid && <HeroBanner data={data?.heroBanner} />}

      <section className="max-w-[1270px] mx-auto pt-[40px]">
        <SpecificationsFeaturesTabs
          key={numColumns}
          modelName={productName}
          carModels={modelsVersionList}
          numColumns={numColumns}
        />
      </section>

      {data?.findDealer && (
        <section className="test-drive-section  px-4  pt-[40px]">
          <DealerFinder data={data.findDealer} />
        </section>
      )}

      {data?.testDriveCard && (
        <section className="test-drive-section px-4 pt-[40px]">
          <TestDriveCard data={data?.testDriveCard} />
        </section>
      )}

      {data?.compareCard && isValid && (
        <section className="test-drive-section px-4 pb-[40px]">
          <TestDriveCard data={data?.compareCard} isRight={true} />
        </section>
      )}
    </div>
  );
};

export default SpecsPage;
