import React from 'react';
import { PlatformFilter } from '../types';

interface FilterTabsProps {
  currentFilter: PlatformFilter;
  onFilterChange: (filter: PlatformFilter) => void;
}

const tabs: PlatformFilter[] = ['All', 'Twitter', 'LinkedIn', 'TikTok'];

const FilterTabs: React.FC<FilterTabsProps> = ({ currentFilter, onFilterChange }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onFilterChange(tab)}
          className={`px-6 py-2 rounded-full font-mono text-sm font-medium transition-all duration-300 border ${
            currentFilter === tab
              ? 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
          }`}
        >
          {tab === 'All' ? 'ALL HOOKS' : tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
