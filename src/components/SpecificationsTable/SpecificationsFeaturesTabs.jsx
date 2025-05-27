import { useState, useEffect } from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { CgToggleSquare, CgToggleSquareOff } from "react-icons/cg";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCarModelsDetails } from "../../redux/slices/carModelsSlice";

const transformDataForTable = (data, dataType) => {
  if (!data || !Array.isArray(data) || data.length === 0) return [];

  return data.map((item) => {
    const { categoryName, categoryDetails } = item.Details;
    const details = categoryDetails.map((detail) => ({
      spectype: detail.title
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())
        .trim(),
      values:
        dataType === "features" && (detail.value === 1 || detail.value === 0)
          ? detail.value === 1
            ? "Yes"
            : "No"
          : detail.value == "null"
          ? "-"
          : detail.value?.toString() || "-",
    }));

    return {
      category: categoryName
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())
        .replace(/andtyre/i, "and Tyres")
        .replace(/Fueltankcapacity/i, "Fuel Tank Capacity")
        .replace(/Seatingcapacity/i, "Seating Capacity")
        .replace(/Comfortandconvenience/i, "Comfort and Convenience")
        .replace(/Safetyandsecurity/i, "Safety and Security")
        .trim(),
      details,
    };
  });
};

const SpecificationsFeaturesTabs = ({
  carDetails: propCarDetails = {},
  carModels: propCarModels = [],
  numColumns = 2,
  useStaticHeader = false,
  staticHeaderData = [],
  modelName,
  modelType = "ICE",
  productName,
}) => {
  const dispatch = useDispatch();
  const { modelsDetailsMap, loading, error } = useSelector(
    (state) => state.models
  );

  const carModels = propCarModels;
  const carDetails = useStaticHeader ? propCarDetails : modelsDetailsMap;

  const [activeTab, setActiveTab] = useState("specifications");
  const [expanded, setExpanded] = useState({});
  const [expandAll, setExpandAll] = useState(false);
  const [showDifferences, setShowDifferences] = useState(false);
  const [selectedModels, setSelectedModels] = useState(() => {
    return Array.from(
      { length: numColumns },
      (_, idx) => carModels[idx]?._id || ""
    );
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    if (!useStaticHeader && carModels.length > 0) {
      const updatedSelectedModels = Array.from(
        { length: numColumns },
        (_, idx) => selectedModels[idx] || carModels[idx]?._id || ""
      );

      if (
        selectedModels.length !== numColumns ||
        selectedModels.some((id, idx) => id !== updatedSelectedModels[idx])
      ) {
        setSelectedModels(updatedSelectedModels);
      }

      updatedSelectedModels.forEach((modelId, idx) => {
        if (
          modelId &&
          !carDetails[modelId] &&
          carModels.find((m) => m._id === modelId)
        ) {
          dispatch(
            fetchCarModelsDetails({
              modelName,
              modelType,
              productName,
              modelVersion: modelId,
              isStaticHeader: false,
            })
          );
        }
      });
    }
  }, [
    useStaticHeader,
    carModels,
    numColumns,
    selectedModels,
    carDetails,
    dispatch,
    modelName,
    modelType,
    productName,
  ]);

  useEffect(() => {
    if (!carDetails || Object.keys(carDetails).length === 0) return;

    const firstModelData = Object.values(carDetails)[0];
    const currentData =
      activeTab === "specifications"
        ? transformDataForTable(
            firstModelData?.specifications,
            "specifications"
          )
        : transformDataForTable(firstModelData?.features, "features");

    if (currentData.length > 0) {
      const firstCategory = currentData[0].category;
      setExpanded((prev) => ({
        ...prev,
        [firstCategory]: true,
      }));
    }
  }, [activeTab, carDetails]);

  const handleSelection = (model, idx) => {
    if (!model?._id) return;

    const updated = [...selectedModels];
    updated[idx] = model._id;
    setSelectedModels(updated);
    setOpenDropdown(null);

    if (!carDetails[model._id]) {
      dispatch(
        fetchCarModelsDetails({
          modelName,
          modelType,
          productName,
          modelVersion: model._id,
          isStaticHeader: useStaticHeader,
        })
      );
    }
  };

  const toggleExpand = (category) => {
    setExpanded((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const toggleExpandAll = () => {
    if (!carDetails || Object.keys(carDetails).length === 0) return;
    const firstModelData = Object.values(carDetails)[0];
    const currentData =
      activeTab === "specifications"
        ? transformDataForTable(
            firstModelData?.specifications,
            "specifications"
          )
        : transformDataForTable(firstModelData?.features, "features");
    const newExpandedState = {};
    currentData.forEach((item) => {
      newExpandedState[item.category] = !expandAll;
    });
    setExpanded(newExpandedState);
    setExpandAll((prev) => !prev);
  };

  const renderDropdown = (idx) => (
    <div key={idx} className="relative flex-1">
      <div
        className="border-b-2 border-gray-700 p-2 cursor-pointer flex justify-between items-center truncate"
        onClick={() => setOpenDropdown(openDropdown === idx ? null : idx)}
      >
        <span className="truncate sm:max-w-[150px] md:max-w-[180px] lg:max-w-full max-w-[100px] ">
          {carModels.find((m) => m._id === selectedModels[idx])?.version ||
            "Select Model"}
        </span>
        {openDropdown === idx ? <FaAngleUp /> : <FaAngleDown />}
      </div>
      {openDropdown === idx && (
        <div className="absolute bg-white shadow-lg mt-1 w-full z-0">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border-b-2 outline-none"
          />
          <div className="max-h-40 overflow-y-auto">
            {carModels
              .filter((model) =>
                model.version.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((model) => {
                const isSelectedInCurrent = selectedModels[idx] === model._id;
                const isSelectedInOther = selectedModels
                  .filter((_, i) => i !== idx)
                  .includes(model._id);

                return (
                  <div
                    key={model._id}
                    className={`p-2 cursor-pointer ${
                      isSelectedInCurrent
                        ? "bg-blue-100 text-blue-600"
                        : isSelectedInOther
                        ? "bg-gray-100 text-gray-400"
                        : "hover:bg-gray-300"
                    }`}
                    style={{
                      pointerEvents:
                        isSelectedInCurrent || isSelectedInOther
                          ? "none"
                          : "auto",
                    }}
                    onClick={() =>
                      !isSelectedInCurrent &&
                      !isSelectedInOther &&
                      handleSelection(model, idx)
                    }
                  >
                    {model.version}
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );

  const renderStaticHeader = () => (
    <div className="flex flex-row items-center w-full">
      {staticHeaderData.map((header, idx) => (
        <div
          key={header.id || idx}
          className={`flex-1 text-center py-6 ${
            idx !== 1 ? "bg-gray-200" : "bg-white"
          }`}
        >
          <p className="text-sm font-medium text-gray-600">Tata</p>
          <p className="text-lg font-semibold">{header.version || "N/A"}</p>
        </div>
      ))}
    </div>
  );

  const renderTable = (dataType) => {
    if (!carDetails) return null;

    const modelIds = useStaticHeader
      ? staticHeaderData.map((header) => header.id).filter((id) => id)
      : selectedModels;

    if (modelIds.length === 0) return <div>No data available</div>;

    const transformedDataByModel = modelIds.map((modelId) =>
      transformDataForTable(carDetails[modelId]?.[dataType], dataType)
    );

    const categories = [
      ...new Set(
        transformedDataByModel
          .flat()
          .map((item) => item?.category)
          .filter(Boolean)
      ),
    ];

    if (categories.length === 0) return <div>No data available</div>;

    return categories.map((category, index) => {
      const detailsByModel = modelIds.map((modelId, modelIdx) => {
        const categoryData = transformedDataByModel[modelIdx].find(
          (item) => item.category === category
        );
        return categoryData ? categoryData.details : [];
      });

      const specTypes = [
        ...new Set(
          detailsByModel.flatMap((details) =>
            details.map((detail) => detail.spectype)
          )
        ),
      ];

      const filteredDetails = specTypes
        .map((spectype) => {
          const values = Array(numColumns).fill("-");
          modelIds.forEach((modelId, idx) => {
            if (idx < numColumns) {
              const detail = detailsByModel[idx].find(
                (d) => d.spectype === spectype
              );
              values[idx] = detail ? detail.values : "-";
            }
          });
          return { spectype, values };
        })
        .filter((detail) => {
          if (!showDifferences || dataType !== "features") return true;
          const uniqueValues = [...new Set(detail.values)];
          return uniqueValues.length > 1;
        });

      if (filteredDetails.length === 0) return null;

      return (
        <div key={index} className="py-4">
          <div
            className="flex justify-between items-center cursor-pointer py-2"
            onClick={() => toggleExpand(category)}
          >
            <span className="text-base font-medium">{category}</span>
            <span className="text-3xl">{expanded[category] ? "−" : "+"}</span>
          </div>
          {expanded[category] && (
            <div className="overflow-hidden transition-all duration-300">
              <div className="table-responsive overflow-x-auto scrollbar-hide">
                <table className="min-w-full border-collapse text-left mt-2 table-fixed border-t-2 border-gray-300">
                  <tbody>
                    {filteredDetails.map((detail, i) => (
                      <tr
                        key={i}
                        className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
                      >
                        <td
                          className="px-2 py-4 text-sm"
                          style={{
                            width: `${100 / (numColumns + 1)}%`,
                            whiteSpace: "normal",
                            wordBreak: "break-word",
                            maxWidth: "200px",
                          }}
                        >
                          {detail.spectype}
                        </td>
                        {detail.values.map((val, idx) => (
                          <td
                            key={idx}
                            className="px-2 py-4 text-sm"
                            style={{
                              width: `${100 / (numColumns + 1)}%`,
                              whiteSpace: "normal",
                              wordBreak: "break-word",
                              maxWidth: "200px",
                            }}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="">
      <div
        className={`sticky top-20 bg-white ${
          useStaticHeader ? "" : "py-6 px-4"
        } z-5`}
      >
        <div className="flex gap-4 w-full">
          {!useStaticHeader && (
            <p className="text-2xl font-semibold flex-1 truncate">Tata</p>
          )}
          {useStaticHeader
            ? renderStaticHeader()
            : Array.from({ length: numColumns }).map((_, idx) =>
                renderDropdown(idx)
              )}
        </div>
      </div>

      <div className="flex max-w-[1270px] mx-auto px-4 pb-6 flex-col sm:flex-row justify-between py-6 space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex flex-wrap">
          {["specifications", "features"].map((tab) => (
            <button
              key={tab}
              className={`px-4 md:px-0 md:pr-4 py-2 font-medium ${
                activeTab === tab ? "text-blue-600" : "text-gray-500"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap">
          <button
            className={`px-4 py-2 flex ${
              activeTab === "features"
                ? showDifferences
                  ? "text-blue-600"
                  : "text-gray-400"
                : "text-gray-400 cursor-not-allowed"
            }`}
            onClick={() =>
              activeTab === "features" && setShowDifferences((prev) => !prev)
            }
            disabled={activeTab !== "features"}
          >
            {!showDifferences ? (
              <CgToggleSquare className="text-xl" />
            ) : (
              <CgToggleSquareOff className="text-xl" />
            )}
            <span className="ml-2">Only Differences</span>
          </button>
          <Link
            to="../src/assets/brochure/curvv-brochure-nitro-crimson.pdf"
            download
          >
            <button className="px-4 py-2 flex items-center text-blue-600">
              <MdOutlineFileDownload className="mr-2" /> Brochure
            </button>
          </Link>
          <button
            className="px-4 md:px-0 md:pl-4 py-2 text-blue-600"
            onClick={toggleExpandAll}
          >
            {expandAll ? "- Collapse All" : "+ Expand All"}
          </button>
        </div>
      </div>

      <div className="max-w-[1270px] mx-auto px-4 pb-6">
        {activeTab === "specifications"
          ? renderTable("specifications")
          : renderTable("features")}
      </div>
    </div>
  );
};

export default SpecificationsFeaturesTabs;
