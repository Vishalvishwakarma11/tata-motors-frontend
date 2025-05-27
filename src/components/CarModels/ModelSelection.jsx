import React, { useState } from "react";
import carModels from "./carModels";
import SalesForm from "../Sales/SalesForms";

const ModelSelection = () => {
  const [selectedModel, setSelectedModel] = useState(null);

  const handleModelClick = (model) => {
    if (selectedModel?.name == model.name) {
      setSelectedModel(null); // Deselect
    } else {
      setSelectedModel(model); // Select
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 pt-10">
        <p className="text-center text-[#383737] text-xl md:text-3xl font-medium mb-8">
          Which model are you interested in?
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
          {carModels.map((model) => (
            <div
              key={model.name}
              className={`flex flex-col items-center cursor-pointer transition-all duration-500 ${
                selectedModel && selectedModel.name !== model.name
                  ? "opacity-60 blur-[1px]"
                  : "hover:scale-105 opacity-100"
              }`}
              onClick={() => handleModelClick(model)}
            >
              <img
                src={model.image}
                alt={model.name}
                className="w-full max-w-[100%] object-contain"
              />
              <span className="mt-2 text-sm md:text-base font-medium text-center">
                {model.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      {selectedModel && (
        <div className="mt-12">
          <SalesForm model={selectedModel} />
        </div>
      )}
    </>
  );
};

export default ModelSelection;
