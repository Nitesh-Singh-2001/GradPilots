import React, { useState } from 'react';
import { LayoutGrid, List, Map as MapIcon, ChevronDown } from 'lucide-react';
import ScholarshipCard from './ScholarshipCard';

const ControlBar = ({ sortBy, setSortBy, totalItems }) => {
  const [viewMode, setViewMode] = useState('cards'); // 'cards', 'table', 'map'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row justify-between items-center z-10 relative">
      <div className="flex items-center w-full mb-4 sm:mb-0 sm:w-auto">
        <span className="text-sm font-medium text-slate-600 mr-4 hidden md:block">
          {totalItems} results found
        </span>
        <div className="flex p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
          <button
            onClick={() => setViewMode('cards')}
            className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'cards' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden sm:inline">Cards</span>
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'table' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Table</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'map' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Map</span>
          </button>
        </div>
      </div>

      <div className="flex items-center w-full sm:w-auto justify-end">
        <label className="text-sm font-medium text-slate-600 mr-3 shrink-0">Sort by:</label>
        <div className="relative w-48">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2 pl-3 pr-10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors cursor-pointer"
          >
            <option value="relevance">Relevance</option>
            <option value="amount_high">Amount (High to Low)</option>
            <option value="deadline">Deadline (Chronological)</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

const MainGrid = ({ scholarships, savedIds, onToggleSave, onLoadMore, hasMore }) => {
  if (scholarships.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 border-dashed p-12 text-center text-slate-500">
        <p className="text-lg font-medium mb-1">No scholarships found</p>
        <p className="text-sm">Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((scholarship) => (
          <ScholarshipCard
            key={scholarship.id}
            scholarship={scholarship}
            isSaved={savedIds.includes(scholarship.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
      
      {hasMore && (
        <div className="mt-8 text-center pb-8">
          <button
            onClick={onLoadMore}
            className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Load More Scholarships
          </button>
        </div>
      )}
    </div>
  );
};

export { ControlBar, MainGrid };
