const CarModelSelect = ({ label, isRequired = true, id, ...props }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-sm font-medium mb-1">
      {label}
      {isRequired && <span className="text-red-600">*</span>}
    </label>
    <select
      id={id}
      className="w-full border-gray-300 p-[8px] border rounded-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
      {...props}
    >
      <option value="">Select a model</option>
      <option value="Nexon.ev">Nexon.ev</option>
      <option value="Tiago.ev">Tiago.ev</option>
      <option value="Punch.ev">Punch.ev</option>
    </select>
  </div>
);

export default CarModelSelect;
