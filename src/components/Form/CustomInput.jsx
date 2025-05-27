const CustomInput = ({ label, isRequired = true, id, ...props }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-sm font-medium mb-1">
      {label}
      {isRequired && <span className="text-red-600">*</span>}
    </label>
    <input
      id={id}
      className="w-full border-gray-300 py-[6px] px-[12px] rounded-sm border shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
      {...props}
    />
  </div>
);

export default CustomInput;
