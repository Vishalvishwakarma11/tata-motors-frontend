import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useDispatch } from "react-redux";
import { fetchPrices, setFilters } from "../../redux/slices/priceSlice";

const PriceRangeSlider = ({
  selectedPayment,
  minTotal,
  maxTotal,
  handleMinChange,
  handleMaxChange,
}) => {
  const maxValue = 20;
  const minValue = 1;

  const calculateProgress = () => {
    const min = minTotal;
    const max = maxTotal;
    const range = maxValue - minValue;
    const left = ((min - minValue) / range) * 100;
    const width = ((max - min) / range) * 100;
    return { left, width };
  };

  const { left, width } = calculateProgress();

  const onMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxTotal - 1);
    handleMinChange({ target: { value } });
  };

  const onMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minTotal + 1);
    handleMaxChange({ target: { value } });
  };

  return (
    <div className="relative w-full py-4">
      <div className="absolute h-[7px] w-full bg-gray-200 rounded-lg"></div>
      <div
        className="absolute h-[7px] bg-blue-500 rounded-lg"
        style={{
          left: `${Math.max(0, Math.min(left, 100))}%`,
          width: `${Math.max(0, Math.min(width, 100))}%`,
        }}
      />
      <input
        type="range"
        min={minValue}
        max={maxValue}
        value={minTotal}
        onChange={onMinChange}
        className="absolute w-full h-2 bg-transparent appearance-none pointer-events-auto z-10 price-range-slider"
        aria-label={`Minimum ${selectedPayment} price`}
        aria-valuenow={minTotal}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
      />
      <input
        type="range"
        min={minValue}
        max={maxValue}
        value={maxTotal}
        onChange={onMaxChange}
        className="absolute w-full h-2 bg-transparent appearance-none pointer-events-auto z-20 price-range-slider"
        aria-label={`Maximum ${selectedPayment} price`}
        aria-valuenow={maxTotal}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
      />
    </div>
  );
};

const FilterComponent = ({ items, productName }) => {
  const dispatch = useDispatch();
  const { fuelTypes, transmissionTypes, editions } = items;

  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");
  const [editionSelected, setEditionSelected] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState("Total");
  const [minTotal, setMinTotal] = useState(1);
  const [maxTotal, setMaxTotal] = useState(20);
  const [openSections, setOpenSections] = useState({
    fuel: true,
    transmission: true,
    edition: true,
    price: true,
  });

  useEffect(() => {
    const initialFuel = fuelTypes?.[0]?.id || "";
    const initialTransmission = transmissionTypes?.[0]?.id || "";
    const initialEdition = editions?.[0]?.name ? [editions[0].name] : [];

    setFuel(initialFuel);
    setTransmission(initialTransmission);
    setEditionSelected(initialEdition);
  }, [fuelTypes, transmissionTypes, editions]);

  useEffect(() => {
    dispatch(setFilters(selectedPayment));
  }, [selectedPayment]);

  const toggleSection = (section) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));

  const handleEditionChange = (type) =>
    setEditionSelected((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );

  const handleMinChange = (e) => {
    const value = Number(e.target.value);
    setMinTotal(value);
  };

  const handleMaxChange = (e) => {
    const value = Number(e.target.value);
    setMaxTotal(value);
  };

  const resetFilters = async () => {
    const initialFuel = fuelTypes?.[0]?.id || "";
    const initialTransmission = transmissionTypes?.[0]?.id || "";
    const initialEdition = editions?.[0]?.name ? [editions[0].name] : [];

    setFuel(initialFuel);
    setTransmission(initialTransmission);
    setEditionSelected(initialEdition);
    setSelectedPayment("Total");
    setMinTotal(1);
    setMaxTotal(20);

    // setTimeout(() => {
    //   applyFilters();
    // }, 0);
  };

  const applyFilters = () => {
    const editionIds = editions
      ?.filter((edition) => editionSelected.includes(edition.name))
      .map((edition) => edition._id)
      .join(",");

    const minPrice = minTotal * 100000;
    const maxPrice = maxTotal * 100000;
    dispatch(
      fetchPrices({
        modelName: productName,
        fuelTypes: fuel,
        transmissionTypes: transmission,
        editions: editionIds,
        minPrice,
        maxPrice,
      })
    );
  };

  const formatPrice = (value, type) => {
    if (type === "Total") {
      const scaledValue = value * 100000;
      return `${Math.floor(scaledValue / 100000)} L`;
    } else {
      const scaledValue = (value * 100000) / 45;
      return `${Math.floor(scaledValue / 1000)} K`;
    }
  };

  return (
    <div className="w-full md:max-w-xs text-black pb-8">
      <p className="text-2xl font-bold">Price</p>

      {fuelTypes?.length && (
        <FilterSection
          title="Fuel Type"
          isOpen={openSections.fuel}
          toggle={() => toggleSection("fuel")}
        >
          {fuelTypes.map((data) => (
            <RadioOption
              key={data.id}
              name="fuel"
              value={data.name}
              checked={fuel === data.id}
              onChange={() => setFuel(data.id)}
            />
          ))}
        </FilterSection>
      )}

      {transmissionTypes?.length && (
        <FilterSection
          title="Transmission Type"
          isOpen={openSections.transmission}
          toggle={() => toggleSection("transmission")}
        >
          {transmissionTypes.map((data) => (
            <RadioOption
              key={data.id}
              name="transmission"
              value={data.name}
              checked={transmission === data.id}
              onChange={() => setTransmission(data.id)}
            />
          ))}
        </FilterSection>
      )}

      {editions?.length && (
        <FilterSection
          title="Edition"
          isOpen={openSections.edition}
          toggle={() => toggleSection("edition")}
        >
          {editions.map(({ name }) => (
            <CheckboxOption
              key={name}
              value={name}
              checked={editionSelected.includes(name)}
              onChange={() => handleEditionChange(name)}
            />
          ))}
        </FilterSection>
      )}

      <FilterSection
        title="Price"
        isOpen={openSections.price}
        toggle={() => toggleSection("price")}
      >
        <div className="w-full max-w-80 mt-2">
          <PriceRangeSlider
            selectedPayment={selectedPayment}
            minTotal={minTotal}
            maxTotal={maxTotal}
            handleMinChange={handleMinChange}
            handleMaxChange={handleMaxChange}
          />
          <div className="flex justify-between text-gray-700 font-medium">
            <span>{formatPrice(minTotal, selectedPayment)}</span>
            <span>{formatPrice(maxTotal, selectedPayment)}</span>
          </div>
        </div>
      </FilterSection>

      <div className="flex border border-blue-600 overflow-hidden mb-4 mt-4">
        {["Total"].map((option) => (
          <button
            key={option}
            className={`w-full py-2 ${
              selectedPayment === option
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600"
            }`}
            onClick={() => setSelectedPayment(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex space-x-6 mt-4">
        <button
          className="bg-white text-blue-600 border border-blue-600 px-4 py-2 w-1/2"
          onClick={applyFilters}
        >
          Apply Filters
        </button>
        <button
          className="text-blue-600 text-center w-1/2"
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

const FilterSection = ({ title, isOpen, toggle, children }) => (
  <div className={` ${isOpen ? "border-b border-gray-300" : ""}`}>
    <div
      className="flex justify-between items-center cursor-pointer"
      onClick={toggle}
    >
      <p className="text-gray-500 pt-6 font-light">{title}</p>
      <ChevronDown size={18} className={isOpen ? "rotate-180" : ""} />
    </div>
    {isOpen && <div className="flex lg:block gap-3 mt-1 pb-3">{children}</div>}
  </div>
);

const RadioOption = ({ name, value, checked, onChange }) => (
  <label className="flex items-center space-x-2 pb-2">
    <input type="radio" name={name} checked={checked} onChange={onChange} />
    <span>{value}</span>
  </label>
);

const CheckboxOption = ({ value, checked, onChange }) => (
  <label className="flex items-center space-x-2 pb-2">
    <input
      type="checkbox"
      name="edition"
      checked={checked}
      onChange={onChange}
    />
    <span>{value}</span>
  </label>
);

export default FilterComponent;
