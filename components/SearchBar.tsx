import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto mb-10 group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="text-zinc-500 group-focus-within:text-purple-400 transition-colors" size={24} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search keywords (e.g., Python, SaaS, Growth)..."
        className="w-full bg-zinc-900 border-2 border-zinc-800 text-white pl-14 pr-6 py-4 rounded-xl focus:outline-none focus:border-purple-500 focus:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-300 placeholder-zinc-600 text-lg font-mono"
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block">
        <span className="text-xs text-zinc-600 bg-zinc-800 px-2 py-1 rounded border border-zinc-700 font-mono">CTRL + K</span>
      </div>
    </div>
  );
};

export default SearchBar;
