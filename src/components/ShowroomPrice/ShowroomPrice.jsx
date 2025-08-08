import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CityDropdown from "./CityDropdown";
import ModelForm from "../FloatingButtons/ModelForm";

const PriceDetails = ({ price, variants, emi, buttonText, buttonLink }) => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);

  const handleClick = () => {
    if (buttonLink) {
      navigate(buttonLink);
    }
  };

  return (
    <div className="bg-[#212529] text-white  py-14  w-full mx-auto ">
      <div className="flex flex-col lg:flex-row justify-between gap-6 max-w-[1270px] px-4 mx-auto ">
        <div className="w-full lg:w-1/2 lg:pr-8 ">
          {/* <label className="block text-lg font-medium mb-1">
            Showroom price in
          </label>
          <CityDropdown /> */}

          <div className="mt-12 hidden md:block">
            <p className="text-sm text-white leading-relaxed">
              * Prices indicated are Ex-showroom prices. Prices are subject to
              change without prior information at discretion of Tata Motors.
            </p>
            <p className="text-sm text-white mt-2">
              ** Offers applicable for selected models.
            </p>
            <p className="text-sm text-white mt-2">
              ** Final offers will be at the discretion of Tata Motors.
            </p>
            {/* <p className="text-sm text-white mt-2">
              # EMI calculated is based on Flexi scheme of Rs.809 per lac
              installment for first 6 months. The subsequent EMI after 6 months
              will be higher. The final EMI and Finance will be at the sole
              discretion of the Financier.
            </p> */}
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:gap-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-around gap-4">
            <div className="min-w-[170px]">
              <p className="text-base text-[#f8f8f8]">Starting from</p>
              <p className="text-3xl font-bold">Rs{price.toLocaleString()}*</p>
              <p className="text-base text-[#eaeaec]">
                {variants} Variants available
              </p>
            </div>
            <button
              onClick={handleClick}
              className="min-w-[170px] border-2 border-white px-6 py-2 text-base hover:bg-white hover:text-black transition w-full lg:w-auto"
            >
              {buttonText}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-around gap-4">
            <div className="min-w-[170px]">
              <p className="text-base text-[#f8f8f8]">Starting EMI of</p>
              <p className="text-3xl font-bold">Rs{emi.toLocaleString()}#</p>
            </div>
            <button
              className="border-2 border-white px-6 py-2 text-base hover:bg-white hover:text-black transition w-full lg:w-auto"
              onClick={() => setShowForm(true)}
            >
              Get loan offers
            </button>
            {/* {showForm && <></>} */}
            {showForm && <ModelForm onClose={() => setShowForm(false)} />}
          </div>
        </div>
        <div className="w-full lg:w-1/2 block md:hidden">
          <div className="mt-6">
            <p className="text-sm text-white leading-relaxed">
              * Prices indicated are Ex-showroom prices. Prices are subject to
              change without prior information at discretion of Tata Motors.
            </p>
            <p className="text-sm text-white mt-2">
              ** Offers applicable for selected models.
            </p>
            <p className="text-sm text-white mt-2">
              ** Final offers will be at the discretion of Tata Motors.
            </p>
            <p className="text-sm text-white mt-2">
              # EMI calculated is based on Flexi scheme of Rs.809 per lac
              installment for first 6 months. The subsequent EMI after 6 months
              will be higher. The final EMI and Finance will be at the sole
              discretion of the Financier.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShowroomPrice = ({ citiesData }) => {
  const [selectedCity, setSelectedCity] = useState("Price");
  const { price, variants, emi, buttonText, buttonLink } = citiesData;

  return (
    <div className="flex justify-center items-center">
      <PriceDetails
        price={price}
        variants={variants}
        emi={emi}
        buttonText={buttonText}
        buttonLink={buttonLink}
      />
    </div>
  );
};

export default ShowroomPrice;
