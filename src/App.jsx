import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import HeaderStats from './components/HeaderStats';
import { ControlBar, MainGrid } from './components/MainGrid';
import { useLocalStorage } from './hooks/useLocalStorage';
import data from './data.json';
import { ShoppingCart } from 'lucide-react';

function App() {
  // Local storage setup for data/cart
  const [scholarshipsData, setScholarshipsData] = useLocalStorage('scholarshipData', []);
  const [savedIds, setSavedIds] = useLocalStorage('scholarshipCart', []);

  // Application State
  const [filters, setFilters] = useState({
    country: [],
    stream: [],
    level: [],
    deadline: ''
  });
  
  const [sortBy, setSortBy] = useState('relevance');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  // Initial load logic
  useEffect(() => {
    if (scholarshipsData.length === 0) {
      setScholarshipsData(data);
    }
  }, []);

  const resetFilters = () => {
    setFilters({
      country: [],
      stream: [],
      level: [],
      deadline: ''
    });
    setPage(1);
    setSortBy('relevance');
  };

  const currentData = scholarshipsData.length > 0 ? scholarshipsData : data;

  // Filter Logic
  const filteredScholarships = useMemo(() => {
    return currentData.filter((scholarship) => {
      // Country
      if (filters.country.length > 0 && !filters.country.includes(scholarship.country)) {
        return false;
      }
      // Stream
      if (filters.stream.length > 0 && !filters.stream.includes(scholarship.stream)) {
        return false;
      }
      // Level
      if (filters.level.length > 0 && !filters.level.includes(scholarship.level)) {
        return false;
      }
      // Deadline (simple cutoff: must be before or exactly on the selected deadline date)
      if (filters.deadline) {
        if (new Date(scholarship.deadline) > new Date(filters.deadline)) {
          return false;
        }
      }
      return true;
    });
  }, [filters, currentData]);

  // Sorting Logic
  const sortedScholarships = useMemo(() => {
    const arr = [...filteredScholarships];
    if (sortBy === 'amount_high') {
      return arr.sort((a, b) => {
        // Full funding effectively highest, or sort by amount
        if (a.isFullFunding && !b.isFullFunding) return -1;
        if (!a.isFullFunding && b.isFullFunding) return 1;
        return b.amount - a.amount;
      });
    } else if (sortBy === 'deadline') {
      return arr.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }
    // 'relevance' - default order
    return arr;
  }, [filteredScholarships, sortBy]);

  // Pagination Logic
  const paginatedScholarships = sortedScholarships.slice(0, page * itemsPerPage);
  const hasMore = paginatedScholarships.length < sortedScholarships.length;

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) => 
      prev.includes(id) 
        ? prev.filter(savedId => savedId !== id)
        : [...prev, id]
    );
  };

  // Derive unique options from data for sidebar filters
  const countries = useMemo(() => [...new Set(currentData.map((s) => s.country))], [currentData]);
  const streams = useMemo(() => [...new Set(currentData.map((s) => s.stream))], [currentData]);
  const levels = useMemo(() => [...new Set(currentData.map((s) => s.level))], [currentData]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters, sortBy]);

  return (
    <div className="min-h-screen font-sans">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                GradPilots
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative cursor-pointer flex items-center bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors">
                <ShoppingCart className="w-4 h-4 text-blue-600 mr-2" />
                <span className="text-sm font-semibold text-slate-700">Cart</span>
                {savedIds.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm">
                    {savedIds.length}
                  </span>
                )}
              </div>
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold border border-blue-200">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Stats */}
        <HeaderStats 
          scholarships={currentData} 
          displayedCount={sortedScholarships.length} 
        />

        <div className="flex flex-col md:flex-row gap-8 relative items-start">
          {/* Sidebar Area */}
          <Sidebar 
            filters={filters} 
            setFilters={setFilters} 
            onReset={resetFilters}
            countries={countries}
            streams={streams}
            levels={levels}
          />
          
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <ControlBar 
              sortBy={sortBy} 
              setSortBy={setSortBy} 
              totalItems={sortedScholarships.length} 
            />
            
            <MainGrid 
              scholarships={paginatedScholarships}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onLoadMore={handleLoadMore}
              hasMore={hasMore}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
