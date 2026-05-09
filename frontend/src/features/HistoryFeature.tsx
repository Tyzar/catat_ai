import React from 'react';
import { useAppContext } from '../store/context';
import { TransactionItem } from '../ui/transaction/TransactionItem';
import { Search, Filter } from 'lucide-react';

export const HistoryFeature: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div className="p-6 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold font-display">History</h2>
          <p className="text-gray-400">Track all your transactions</p>
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-surface border border-white/10 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-primary/50 text-sm"
            />
          </div>
          <button className="p-2 border border-white/10 rounded-xl hover:bg-white/5 text-gray-400">
            <Filter size={18} />
          </button>
        </div>
      </header>

      <div className="glass-card overflow-hidden">
        {state.transactions.length > 0 ? (
          <div className="divide-y divide-white/5">
            {state.transactions.map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-gray-500 mb-2 italic">No transactions yet.</div>
            <p className="text-sm text-gray-600">Start talking to Catat AI to add some!</p>
          </div>
        )}
      </div>
    </div>
  );
};
