import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  fetchCarModelsDetails,
  fetchCarModelsVersion,
} from "../../redux/slices/carModelsSlice";
import { setSelectedCarId } from "../../redux/slices/commonSlice";
import { parseProductName } from "../../utils/useProductData";
import CarCompareComp from "./CarCompareComp";
import DefaultCarComp from "./DefaultCarComp";

const CarCompareCard = ({
  productName = "",
  carData = {},
  modelList = [],
  showModel = true,
  sharedHeight,
  onHeightChange,
}) => {
  const dispatch = useDispatch();
  const { productName: currPage } = useParams();
  const { modelName: useCarModel } = parseProductName(currPage);
  const modelsDetailsWithDifferentProduct = useSelector(
    (state) => state.models.modelsDetailsWithoutProduct
  );
  const selectedCarId = useSelector((state) => state.common.selectedCarId);

  const modelsDetailsWithSameProduct = useSelector(
    (state) => state.models.modelsDetailsWithProduct
  );

  const [selectedModel, setSelectedModel] = useState(productName || "");
  const [selectedICE, setSelectedICE] = useState("");
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [localDivHeight, setLocalDivHeight] = useState(0);
  const [showICEOptions, setShowICEOptions] = useState(false);
  const [showVersionOptions, setShowVersionOptions] = useState(false);
  const [showModelOptions, setShowModelOptions] = useState(false);
  useEffect(() => {
    const selectedIds = [
      modelsDetailsWithDifferentProduct?.versionID?._id,
      modelsDetailsWithSameProduct?.versionID?._id,
    ];

    dispatch(setSelectedCarId(selectedIds));
  }, [
    dispatch,
    modelsDetailsWithDifferentProduct?.versionID?._id,
    modelsDetailsWithSameProduct?.versionID?._id,
  ]);

  const modelFromState =
    modelsDetailsWithDifferentProduct?.modelID?.model?.toLowerCase() || "";

  const normalizeProductName = (name) => {
    if (!name) return null;

    const parts = name.split(".");
    return parts
      .map((part, index) =>
        index === 0
          ? part.toLowerCase()
          : part.charAt(0).toUpperCase() + part.slice(1)
      )
      .join("");
  };

  const selectEvOrIce = normalizeProductName(currPage);

  const filteredCarData = productName
    ? carData[
        selectedICE
          ? selectedICE === "EV"
            ? `${useCarModel?.toLowerCase()}Ev`
            : useCarModel?.toLowerCase() || ""
          : selectEvOrIce
      ] || {}
    : carData[
        selectedICE === "EV" ? `${modelFromState}Ev` : modelFromState || ""
      ] || {};

  console.log("currPage", productName);

  const { title = "", imageUrl = "" } = filteredCarData;

  const modelsVersionList = useSelector((state) =>
    productName
      ? state.models.modelsVersionListWithProduct || []
      : state.models.modelsVersionListWithoutProduct || []
  );

  const carPrice = productName
    ? modelsDetailsWithSameProduct?.specifications[0].Details.categoryDetails[0]
        .value
    : modelsDetailsWithDifferentProduct?.specifications[0].Details
        .categoryDetails[0].value;

  const handleHeightChange = (height) => {
    if (productName) {
      setLocalDivHeight(height);
      onHeightChange?.(height);
    }
  };

  const toggleModelOptions = () => {
    if (!productName) {
      setShowModelOptions((prev) => !prev);
      setShowICEOptions(false);
      setShowVersionOptions(false);
    }
  };

  const toggleICEOptions = () => {
    setShowICEOptions((prev) => !prev);
    setShowModelOptions(false);
    setShowVersionOptions(false);
  };

  const toggleVersionOptions = () => {
    setShowVersionOptions((prev) => !prev);
    setShowModelOptions(false);
    setShowICEOptions(false);
  };

  // useEffect(() => {
  //   if (productName && modelList?.length > 0) {
  //     const firstModelData = modelList.find(
  //       (item) =>
  //         item.model?.toLowerCase() === selectedModel?.toLowerCase() ||
  //         !selectedModel
  //     );
  //     const firstICE = firstModelData?.modalTypes?.[0]?.name || "";
  //     setSelectedICE(firstICE);
  //     if (!selectedModel && firstModelData?.model) {
  //       setSelectedModel(firstModelData.model);
  //     }
  //   }
  // }, [productName, modelList, selectedModel]);

  useEffect(() => {
    if (selectedICE && selectedModel) {
      dispatch(
        fetchCarModelsVersion({
          modelName: selectedModel,
          modelType: selectedICE,
          productName: productName,
        })
      );
    }
  }, [dispatch, selectedICE, selectedModel, productName]);

  useEffect(() => {
    if (modelsVersionList?.length > 0 && !selectedVersion && productName) {
      const firstVersion = modelsVersionList[0];
      setSelectedVersion(firstVersion);
    }
  }, [modelsVersionList, selectedVersion, productName]);

  useEffect(() => {
    if (selectedVersion?._id && selectedModel && selectedICE) {
      dispatch(
        fetchCarModelsDetails({
          modelName: selectedModel,
          modelType: selectedICE,
          productName: productName,
          modelVersion: selectedVersion._id,
          isStaticHeader: true,
        })
      );
    }
  }, [dispatch, selectedVersion, selectedModel, selectedICE, productName]);

  return (
    <div
      className={`relative w-1/2 ${!productName ? "bg-[#F8F8F8]" : "bg-white"}`}
    >
      {productName || modelFromState ? (
        <CarCompareComp
          productName={productName}
          title={title}
          carImages={imageUrl}
          onHeightChange={handleHeightChange}
        />
      ) : (
        <DefaultCarComp height={sharedHeight || localDivHeight} />
      )}

      {showModel && (
        <div
          id="car-compare-details"
          className="px-4 text-start md:mx-8 lg:mx-16"
        >
          <fieldset className="space-y-1 relative w-full mt-12">
            <legend className="text-gray-400 text-sm text-start">Model</legend>
            <div
              onClick={toggleModelOptions}
              className="relative border-b min-h-[40px] pb-2 border-black cursor-pointer text-black flex items-center justify-between"
            >
              <span className="font-medium text-[20px] capitalize text-[#212529]">
                {selectedModel || "Select Model"}
              </span>
              {!productName && (
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 text-black ${
                    showModelOptions ? "rotate-180" : ""
                  }`}
                />
              )}
            </div>
            {showModelOptions && (
              <ul className="absolute w-full bg-white text-black rounded shadow-md mt-1 z-30 max-h-[200px] overflow-y-auto">
                {modelList?.length > 0 ? (
                  modelList.map((option) => {
                    const isSelected =
                      selectedModel?.toLowerCase() ===
                      option?.model?.toLowerCase();
                    return (
                      <li
                        key={option?._id || option?.model}
                        onClick={() => {
                          if (!isSelected) {
                            setSelectedModel(option?.model);
                            setSelectedVersion(null);
                            setSelectedICE("");
                            setShowModelOptions(false);
                          }
                        }}
                        className={`px-4 py-2 text-left ${
                          isSelected
                            ? "bg-blue-100 text-blue-600 cursor-not-allowed"
                            : "hover:bg-gray-100 cursor-pointer"
                        }`}
                        style={{ pointerEvents: isSelected ? "none" : "auto" }}
                      >
                        {option?.model || "N/A"}
                      </li>
                    );
                  })
                ) : (
                  <li className="px-4 py-2 text-gray-500">
                    No models available
                  </li>
                )}
              </ul>
            )}
          </fieldset>

          <div className="flex flex-col md:flex-row gap-4 w-full md:pt-[40px] pt-4">
            <fieldset className="space-y-1 relative flex-1">
              <legend className="text-gray-400 text-sm text-start">
                ICE/EV
              </legend>
              <div
                onClick={toggleICEOptions}
                className="relative min-h-[40px] border-b pb-2 border-black cursor-pointer text-black flex items-center justify-between"
              >
                <span className="font-medium text-[20px] text-[#212529]">
                  {selectedICE || "Select ICE/EV"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 text-black ${
                    showICEOptions ? "rotate-180" : ""
                  }`}
                />
              </div>
              {showICEOptions && (
                <ul className="absolute w-full bg-white text-black rounded shadow-md mt-1 z-30 max-h-[200px] overflow-y-auto">
                  {modelList
                    ?.find(
                      (item) =>
                        item.model?.toLowerCase() ===
                        (productName || selectedModel)?.toLowerCase()
                    )
                    ?.modalTypes?.map((option) => {
                      const isSelected = selectedICE === option?.name;
                      return (
                        <li
                          key={option?._id || option?.name}
                          onClick={() => {
                            if (!isSelected) {
                              setSelectedICE(option?.name);
                              setSelectedVersion(null);
                              setShowICEOptions(false);
                            }
                          }}
                          className={`px-4 py-2 text-left ${
                            isSelected
                              ? "bg-blue-100 text-blue-600 cursor-not-allowed"
                              : "hover:bg-gray-100 cursor-pointer"
                          }`}
                          style={{
                            pointerEvents: isSelected ? "none" : "auto",
                          }}
                        >
                          {option?.name || "N/A"}
                        </li>
                      );
                    }) || (
                    <li className="px-4 py-2 text-gray-500">
                      No ICE/EV options available
                    </li>
                  )}
                </ul>
              )}
            </fieldset>

            <fieldset className="space-y-1 relative flex-1">
              <legend className="text-gray-400 text-sm text-start">
                Version
              </legend>
              <div
                onClick={toggleVersionOptions}
                className="relative min-h-[40px] border-b pb-2 border-black cursor-pointer text-black flex items-center justify-between"
              >
                <span className="font-medium text-[20px] text-[#212529] truncate">
                  {selectedVersion?.version || "Select Version"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 text-black ${
                    showVersionOptions ? "rotate-180" : ""
                  }`}
                />
              </div>
              {showVersionOptions && (
                <ul className="absolute w-full bg-white text-black rounded shadow-md mt-1 z-30 max-h-[200px] overflow-y-auto">
                  {modelsVersionList?.length > 0 ? (
                    modelsVersionList.map((option) => {
                      const isSelected = selectedVersion?._id === option?._id;
                      const isDisabled = selectedCarId.includes(option?._id);

                      return (
                        <li
                          key={option?._id}
                          onClick={() => {
                            if (!isDisabled && !isSelected) {
                              setSelectedVersion(option);
                              setShowVersionOptions(false);
                            }
                          }}
                          className={`px-4 py-2 text-left ${
                            isDisabled
                              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                              : isSelected
                              ? "bg-blue-100 text-blue-600 cursor-not-allowed"
                              : "hover:bg-gray-100 cursor-pointer"
                          }`}
                          style={{
                            pointerEvents:
                              isDisabled || isSelected ? "none" : "auto",
                          }}
                        >
                          {option?.version || "N/A"}
                        </li>
                      );
                    })
                  ) : (
                    <li className="px-4 py-2 text-gray-500">
                      No versions available
                    </li>
                  )}
                </ul>
              )}
            </fieldset>
          </div>
        </div>
      )}

      {(productName || modelFromState) && (
        <div className="px-4 pb-10 md:mx-8 lg:mx-16 text-start mt-16">
          <h2 className="text-[24px] font-semibold text-[#212529]">Price</h2>
          <p className="text-[#7a8084] text-[16px] font-light mt-4">
            Starting from
          </p>
          <p className="text-[24px] md:text-[40px] font-bold text-black">
            {carPrice || "N/A"}
            {/* <sup>*</sup> */}
          </p>
          {/* <button className="px-6 py-2 border border-blue-600 text-blue-600 font-medium text-base hover:bg-blue-50 transition mt-7">
            Order now
          </button> */}
          <div className="mt-7 space-y-2 text-sm text-[#7a8084] font-light">
            <p>
              * All models shown are of top variants and for illustration
              purposes only.
            </p>
            <p>
              * Prices indicated are Ex-showroom prices. Contact your dealer for
              exact prices.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarCompareCard;
