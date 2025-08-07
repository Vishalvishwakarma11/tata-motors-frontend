import { useParams } from "react-router-dom";
import productData from "./productData";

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

const useProductData = (section) => {
  const { productName } = useParams();
  const normalizedProductName = normalizeProductName(productName);
  const data = productData[normalizedProductName]?.[section];
  if (!productData[normalizedProductName]) {
    return { productName: null, data: null, isValid: false };
  }

  return {
    productName: normalizedProductName,
    data,
    isValid: true,
  };
};

export const parseProductName = (productName) => {
  if (!productName) return { modelName: "", modelType: "" };

  if (productName.includes(".")) {
    const [modelName, modelType] = productName.split(".");
    return { modelName, modelType };
  }

  return { modelName: productName, modelType: "ice" };
};

export default useProductData;
