const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  helper,
  disabled = false,
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-1 font-medium text-gray-700">{label}</label>
      )}

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full rounded-lg border px-3 py-2 outline-none transition
          ${error ? "border-red-500" : "border-gray-300 focus:border-primary"}
          ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
      />

      {helper && !error && (
        <p className="text-sm text-gray-500 mt-1">{helper}</p>
      )}

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default Input;
