import React, { useState, useMemo, useEffect } from 'react';
import { HOOKS_DATA } from './constants';
import { PlatformFilter } from './types';
import HookCard from './components/HookCard';
import SearchBar from './components/SearchBar';
import FilterTabs from './components/FilterTabs';
import { Terminal } from 'lucide-react';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PlatformFilter>('All');

  // Keyboard shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredHooks = useMemo(() => {
    return HOOKS_DATA.filter((hook) => {
      const matchesSearch = 
        hook.template.toLowerCase().includes(query.toLowerCase()) ||
        hook.category.toLowerCase().includes(query.toLowerCase());

      const matchesFilter = 
        filter === 'All' || 
        hook.platform.toLowerCase().includes(filter.toLowerCase()) ||
        (filter === 'Twitter' && hook.platform.includes('X'));

      return matchesSearch && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-16 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Terminal size={40} className="text-purple-500" />
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-500">
            HOOK VAULT
          </h1>
        </div>
        <p className="text-zinc-400 font-mono text-sm md:text-base max-w-lg mx-auto">
          > ACCESS_GRANTED: {HOOKS_DATA.length} VIRAL TEMPLATES DETECTED.<br />
          > INITIATE_SEARCH_SEQUENCE...
        </p>
      </header>

      {/* Controls */}
      <SearchBar value={query} onChange={setQuery} />
      <FilterTabs currentFilter={filter} onFilterChange={setFilter} />

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHooks.length > 0 ? (
          filteredHooks.map((hook, index) => (
            <HookCard key={index} hook={hook} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 border-2 border-dashed border-zinc-800 rounded-xl">
            <p className="text-zinc-500 font-mono text-lg">NO_RESULTS_FOUND</p>
            <p className="text-zinc-600 text-sm mt-2">Try adjusting your search parameters.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-24 text-center text-zinc-600 text-xs font-mono">
        <p>SYSTEM_STATUS: ONLINE // ENCRYPTED_CONNECTION_SECURE</p>
        <p className="mt-2">&copy; {new Date().getFullYear()} HOOK VAULT INDUSTRIES</p>
      </footer>
    </div>
  );
};

export default App;
