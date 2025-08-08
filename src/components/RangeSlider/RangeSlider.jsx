import { useState, useEffect } from "react";
import rangeSliderData from "./rangeSliderData";

const RangeSlider = () => {
  const [months, setMonths] = useState(rangeSliderData.initialMonths);
  const [deposit, setDeposit] = useState(rangeSliderData.initialDeposit);
  const [emi, setEmi] = useState(0);

  useEffect(() => {
    const principal = rangeSliderData.loanAmount - deposit * 100000;
    const interestRate = rangeSliderData.interestRate / 100 / 12; // Convert to monthly rate
    const totalPayments = months;

    const emiCalculated =
      (principal * interestRate * Math.pow(1 + interestRate, totalPayments)) /
      (Math.pow(1 + interestRate, totalPayments) - 1);

    setEmi(Math.round(emiCalculated));
  }, [months, deposit]);

  return (
    <div className="bg-[#282828] text-white p-6 md:p-10 lg:p-16">
      <div className="w-full">
        <h2 className="text-3xl font-bold mb-6">Calculator</h2>
        <div>
          <h3 className="text-lg font-semibold">Finance</h3>
          <div className="mt-4">
            <p className="mb-2">
              Pay back over <span className="font-bold">{months} months</span>
            </p>
            <input
              type="range"
              min={rangeSliderData.minMonths}
              max={rangeSliderData.maxMonths}
              value={months}
              onChange={(e) => setMonths(parseInt(e.target.value))}
              className="w-full h-1 cursor-pointer accent-blue-500"
            />
          </div>
          <div className="mt-4">
            <p className="mb-2">
              Deposit <span className="font-bold">Rs{deposit} Lakh</span>
            </p>
            <input
              type="range"
              min={rangeSliderData.minDeposit}
              max={rangeSliderData.maxDeposit}
              value={deposit}
              onChange={(e) => setDeposit(parseInt(e.target.value))}
              className="w-full h-1 cursor-pointer accent-blue-500"
            />
          </div>
        </div>
        <div className="bg-[#212529] p-6 mt-6 text-center">
          <p className="text-lg">Per Month</p>
          <p className="text-3xl font-bold">Rs{emi.toLocaleString("en-IN")}</p>
          <p className="text-xs mt-2 text-gray-400">
            * Prices indicated are Ex-showroom prices. Prices are subject to
            change without prior information at the discretion of Tata Motors.
            EMI calculated at {rangeSliderData.interestRate}% interest for a{" "}
            {rangeSliderData.maxMonths / 12}-year term.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RangeSlider;
