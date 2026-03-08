import React from 'react';
import { ShoppingCart, Calendar, MapPin, CheckCircle, GraduationCap } from 'lucide-react';

const ScholarshipCard = ({ scholarship, isSaved, onToggleSave }) => {
  const { title, country, stream, level, amount, isFullFunding, deadline, deadlineMonth } = scholarship;

  // Render a simple flag placeholder (e.g. emoji or icon)
  const getCountryEmoji = (c) => {
    switch (c) {
      case 'USA': return '🇺🇸';
      case 'UK': return '🇬🇧';
      case 'Canada': return '🇨🇦';
      case 'Germany': return '🇩🇪';
      case 'France': return '🇫🇷';
      default: return '🌎';
    }
  };

  const formattedAmount = isFullFunding 
    ? 'Full Funding'
    : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200 overflow-hidden flex flex-col h-full group">
      
      {/* Top section with Country and Action icons */}
      <div className="p-5 pb-3 flex justify-between items-start">
        <div className="flex items-center space-x-2">
          <span className="text-2xl" title={country}>{getCountryEmoji(country)}</span>
          <div className="flex items-center gap-1.5  font-medium text-xs text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
             <MapPin className="w-3 h-3" />
             <span>{country}</span>
          </div>
        </div>
        <button 
          onClick={() => onToggleSave(scholarship.id)}
          className={`p-2 rounded-full transition-colors ${
            isSaved 
            ? 'bg-blue-50 text-blue-600' 
            : 'text-slate-400 hover:bg-slate-50 hover:text-blue-500'
          }`}
          title={isSaved ? "Remove from saved" : "Save scholarship"}
        >
          {isSaved ? <CheckCircle className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Content */}
      <div className="px-5 flex-grow">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded">
            {stream}
          </span>
          <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2 py-1 rounded">
            {level}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        
      </div>

      {/* Details Footer */}
      <div className="p-5 pt-4 mt-auto">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs text-slate-500 mb-1 flex items-center">
              <GraduationCap className="w-3 h-3 mr-1" />
              Funding
            </p>
            <p className={`font-bold ${isFullFunding ? 'text-emerald-600' : 'text-slate-800'}`}>
              {formattedAmount}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 mb-1 flex items-center justify-end">
              <Calendar className="w-3 h-3 mr-1" />
              Deadline
            </p>
            <p className="font-semibold text-amber-600">
              {deadlineMonth}
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-slate-100">
          <button className="w-full py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipCard;
