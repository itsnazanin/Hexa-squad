
const FiltersTabs = ({ options = [], value, onChange }) => {
  return (
    <div className="flex items-center gap-6 bg-white py-3 px-6 rounded-3xl shadow-md">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option)}
          className={`px-2 py-2 rounded-xl text-sm transition ${
            value === option.id
              ? "bg-blue-500 text-white"
              : "text-gray-600 hover:bg-gray-200"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default FiltersTabs;
