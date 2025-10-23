import { Car } from "lucide-react";
import { useEffect, useState } from "react";

const CarLoanCalculator = () => {
  const [carPrice, setCarPrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [result, setResult] = useState(null);

  const calculateLoan = () => {
    const price = parseFloat(carPrice);
    const down = parseFloat(downPayment);
    const annualRate = parseFloat(interestRate);
    const years = parseFloat(loanTerm);

    if (
      !price ||
      price <= 0 ||
      !down ||
      down < 0 ||
      !annualRate ||
      annualRate <= 0 ||
      !years ||
      years <= 0 ||
      down >= price
    ) {
      setResult(null);
      return;
    }

    const P = price - down;
    const monthlyRate = annualRate / 100 / 12;
    const months = years * 12;

    const monthlyPayment =
      (P * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - P;

    setResult({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      loanAmount: P.toFixed(2),
    });
  };

  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
  };

  useEffect(() => {
    calculateLoan();
  }, [carPrice, downPayment, interestRate, loanTerm]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-center mb-8">
          <Car className="h-10 w-10 text-indigo-600 mr-2" />
          <h2 className="text-3xl font-extrabold text-indigo-600">
            Car Loan Calculator
          </h2>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Car Price (Rs)
            </label>
            <input
              type="number"
              min="0"
              value={carPrice}
              onChange={handleInputChange(setCarPrice)}
              placeholder="e.g., 400000"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Down Payment (Rs)
            </label>
            <input
              type="number"
              min="0"
              value={downPayment}
              onChange={handleInputChange(setDownPayment)}
              placeholder="e.g., 100000"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={interestRate}
              onChange={handleInputChange(setInterestRate)}
              placeholder="e.g., 7"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Loan Term (Years)
            </label>
            <input
              type="number"
              min="0"
              value={loanTerm}
              onChange={handleInputChange(setLoanTerm)}
              placeholder="e.g., 5"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 placeholder-gray-400"
            />
          </div>
        </div>

        {result && (
          <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Results</h3>
            <div className="space-y-3">
              <p className="text-gray-700 text-lg">
                Loan Amount:{" "}
                <span className="font-semibold text-indigo-600">
                  Rs {result.loanAmount}
                </span>
              </p>
              <p className="text-gray-700 text-lg">
                Monthly Payment:{" "}
                <span className="font-semibold text-indigo-600">
                  Rs {result.monthlyPayment}
                </span>
              </p>
              <p className="text-gray-700 text-lg">
                Total Payment:{" "}
                <span className="font-semibold text-indigo-600">
                  Rs {result.totalPayment}
                </span>
              </p>
              <p className="text-gray-700 text-lg">
                Total Interest:{" "}
                <span className="font-semibold text-indigo-600">
                  Rs {result.totalInterest}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarLoanCalculator;
