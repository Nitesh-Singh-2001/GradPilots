import React from 'react';
import { GraduationCap, Award, Clock } from 'lucide-react';
import { isDeadlineThisQuarter } from '../utils/helpers';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex items-center space-x-4">
    <div className={`p-3 rounded-lg ${colorClass}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const HeaderStats = ({ scholarships, displayedCount }) => {
  // Calculate stats based on current filtered/available list or full list?
  // Usually stats represent the current filtered view
  const totalScholarships = displayedCount;
  
  const fullFundingCount = scholarships.filter(s => s.isFullFunding).length;
  
  const upcomingDeadlinesCount = scholarships.filter(s => 
    isDeadlineThisQuarter(s.deadline)
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatCard 
        title="Showing Scholarships" 
        value={totalScholarships} 
        icon={GraduationCap} 
        colorClass="bg-blue-50 text-blue-600"
      />
      <StatCard 
        title="Full Funding Options" 
        value={fullFundingCount} 
        icon={Award} 
        colorClass="bg-emerald-50 text-emerald-600"
      />
      <StatCard 
        title="Deadlines This Quarter" 
        value={upcomingDeadlinesCount} 
        icon={Clock} 
        colorClass="bg-amber-50 text-amber-600"
      />
    </div>
  );
};

export default HeaderStats;
