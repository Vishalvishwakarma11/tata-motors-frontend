import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CarCompareCard from "../../components/CarCompareCard/CarCompareCard";
import DealerFinder from "../../components/DealerFinder/DealerFinder";
import SpecificationsFeaturesTabs from "../../components/SpecificationsTable/SpecificationsFeaturesTabs";
import { carModels } from "../../components/SpecificationsTable/SpecificationsFeaturesdata";
import NotFound from "../../components/notFound/NotFound";
import {
  fetchCarModels,
  resetCarModels,
} from "../../redux/slices/carModelsSlice";
import { compareCarImageWithColors } from "../../utils/productData";
import useProductData, { parseProductName } from "../../utils/useProductData";
import { useParams } from "react-router-dom";

const transformCarData = (sameProductData, differentProductData) => {
  const result = {};

  const processData = (data) => {
    if (!data || !data.versionID?._id) return;
    result[data.versionID._id] = {
      _id: data._id,
      modelID: data.modelID,
      versionID: data.versionID,
      specifications: data.specifications,
      features: data.features,
      __v: data.__v,
    };
  };

  processData(sameProductData);
  processData(differentProductData);

  return result;
};

const getStaticHeaderData = (transformedData) => {
  const versions = Object.values(transformedData).map((item) => ({
    version: item.versionID.version,
    id: item.versionID._id,
  }));

  return versions.length >= 2
    ? versions.slice(0, 2)
    : [
        ...versions,
        ...Array(2 - versions.length).fill({ version: "N/A", id: null }),
      ];
};

const ComparePage = () => {
  const dispatch = useDispatch();
  const { data, isValid } = useProductData("compare");
  const { productName } = useParams();
  const { modelName, modelType } = parseProductName(productName);

  const { modelList } = useSelector((state) => state.models);
  const modelsDetailsWithSameProduct = useSelector(
    (state) => state.models.modelsDetailsWithProduct
  );
  const modelsDetailsWithDifferentProduct = useSelector(
    (state) => state.models.modelsDetailsWithoutProduct
  );

  const carDetails = transformCarData(
    modelsDetailsWithSameProduct,
    modelsDetailsWithDifferentProduct
  );

  const staticHeaderData = getStaticHeaderData(carDetails);

  const [sharedHeight, setSharedHeight] = useState(0);

  useEffect(() => {
    dispatch(resetCarModels());
    dispatch(fetchCarModels());
  }, [dispatch]);

  const handleHeightChange = (height) => {
    setSharedHeight(height);
  };

  const numColumns = 2;

  if (!isValid) return <NotFound />;
  return (
    <div>
      <div className="flex w-full text-center">
        {compareCarImageWithColors && (
          <CarCompareCard
            productName={modelName}
            modelList={modelList}
            carData={compareCarImageWithColors}
            showModel={true}
            onHeightChange={handleHeightChange}
            sharedHeight={sharedHeight}
          />
        )}
        {compareCarImageWithColors && (
          <CarCompareCard
            modelList={modelList}
            carData={compareCarImageWithColors}
            showModel={true}
            sharedHeight={sharedHeight}
          />
        )}
      </div>
      <section id="car-compare-details">
        <SpecificationsFeaturesTabs
          key={numColumns}
          carDetails={carDetails}
          carModels={carModels}
          numColumns={numColumns}
          useStaticHeader={true}
          staticHeaderData={staticHeaderData}
        />
      </section>
      {data?.findDealer && (
        <section className="test-drive-section px-4 py-[40px]">
          <DealerFinder data={data.findDealer} />
        </section>
      )}
    </div>
  );
};

export default ComparePage;
