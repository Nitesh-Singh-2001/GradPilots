import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

const Sidebar = ({ filters, setFilters, onReset, countries, streams, levels }) => {
  const handleCheckboxChange = (category, value) => {
    setFilters((prev) => {
      const currentCategory = prev[category];
      if (currentCategory.includes(value)) {
        return {
          ...prev,
          [category]: currentCategory.filter((item) => item !== value),
        };
      } else {
        return {
          ...prev,
          [category]: [...currentCategory, value],
        };
      }
    });
  };

  const FilterSection = ({ title, category, options }) => (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-3">
        {title}
      </h3>
      <div className="space-y-2 relative">
        {options.map((option) => (
          <label key={option} className="flex items-center group cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              checked={filters[category].includes(option)}
              onChange={() => handleCheckboxChange(category, option)}
            />
            <span className="ml-2 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full md:w-64 flex-shrink-0">
      <div className="sticky top-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center text-slate-800">
            <Filter className="w-5 h-5 mr-2" />
            <h2 className="text-lg font-bold">Filters</h2>
          </div>
          <button
            onClick={onReset}
            className="text-slate-400 hover:text-blue-600 transition-colors"
            title="Reset Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <FilterSection title="Country" category="country" options={countries} />
        <FilterSection title="Stream" category="stream" options={streams} />
        <FilterSection title="Level" category="level" options={levels} />

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-3">
            Deadline
          </h3>
          <input
            type="date"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={filters.deadline}
            onChange={(e) => setFilters({ ...filters, deadline: e.target.value })}
          />
        </div>

        <button 
          onClick={() => { /* Real-time filtering handles it, so maybe this just scrolls top or forces re-render if needed */ }}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm transition-colors shadow-sm"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
