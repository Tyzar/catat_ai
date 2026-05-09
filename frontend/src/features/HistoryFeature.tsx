import React, { useState, useMemo } from 'react';
import { useAppContext } from '../store/context';
import { TransactionItem } from '../ui/transaction/TransactionItem';
import { Search, Filter, X } from 'lucide-react';

export const HistoryFeature: React.FC = () => {
  const { state } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = [
    'Food & Beverage', 'Transport', 'Salary', 'Shopping', 
    'Entertainment', 'Utilities', 'Healthcare', 'Others'
  ];

  const filteredTransactions = useMemo(() => {
    return state.transactions.filter((t) => {
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'all' || t.type === typeFilter;
      const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
      
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [state.transactions, searchQuery, typeFilter, categoryFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold font-display">History</h2>
          <p className="text-gray-400">Track all your transactions</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-primary/50 text-sm transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-medium transition-all ${
                isFilterOpen || typeFilter !== 'all' || categoryFilter !== 'all'
                  ? 'border-primary/50 bg-primary/10 text-primary' 
                  : 'border-white/10 text-gray-400 hover:bg-white/5'
              }`}
            >
              <Filter size={18} />
              <span>Filter</span>
            </button>
            {(searchQuery || typeFilter !== 'all' || categoryFilter !== 'all') && (
              <button 
                onClick={clearFilters}
                className="p-2.5 border border-white/10 rounded-xl hover:bg-white/5 text-gray-500 transition-colors"
                title="Clear Filters"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Filter Panel */}
      {isFilterOpen && (
        <div className="glass-card p-6 border-primary/20 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-3 block">Transaction Type</label>
              <div className="flex gap-2">
                {['all', 'income', 'expense'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type as any)}
                    className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold uppercase transition-all ${
                      typeFilter === type
                        ? 'bg-primary text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-3 block">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 cursor-pointer"
              >
                <option value="all" className="bg-surface">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-surface">{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="glass-card overflow-hidden border-white/5">
        <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
          <span className="text-xs font-medium text-gray-500">
            Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
          </span>
        </div>
        {filteredTransactions.length > 0 ? (
          <div className="divide-y divide-white/5">
            {filteredTransactions.map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </div>
        ) : (
          <div className="p-16 text-center">
            <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-600">
              <Search size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-400 mb-1">No matches found</h3>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              We couldn't find any transactions matching your current filters. Try adjusting your search or filters.
            </p>
            <button 
              onClick={clearFilters}
              className="mt-6 text-primary text-sm font-bold hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
