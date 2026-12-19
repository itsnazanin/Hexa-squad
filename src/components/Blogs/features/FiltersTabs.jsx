
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FiltersTabs = ({ options = [], value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.id === value);

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex items-center gap-6 bg-white py-3 px-6 rounded-3xl shadow-md">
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

      {/* Mobile Dropdown */}
      <div className="relative w-full md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full flex items-center justify-between bg-white shadow-md rounded-2xl px-4 py-3 text-sm"
        >
          <span>
            مرتب‌سازی: {selectedOption?.label || "انتخاب کنید"}
          </span>

          <ChevronDown
            size={18}
            className={`transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full mt-2 right-0 w-full bg-white shadow-lg rounded-2xl p-2 z-50 flex flex-col gap-1">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`text-right px-4 py-3 rounded-xl text-sm transition ${
                  value === option.id
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default FiltersTabs;
