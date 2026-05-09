import React from 'react';
import type { Transaction } from '../../store/state';
import { ShoppingCart, Utensils, Car, Briefcase, Film, Zap, HeartPulse, MoreHorizontal } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'Food & Beverage': <Utensils size={18} />,
  'Transport': <Car size={18} />,
  'Salary': <Briefcase size={18} />,
  'Shopping': <ShoppingCart size={18} />,
  'Entertainment': <Film size={18} />,
  'Utilities': <Zap size={18} />,
  'Healthcare': <HeartPulse size={18} />,
  'Others': <MoreHorizontal size={18} />,
};

export const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
        transaction.type === 'income' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
      }`}>
        {categoryIcons[transaction.category] || categoryIcons['Others']}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium truncate">{transaction.title}</h4>
        <p className="text-xs text-gray-500">{transaction.category}</p>
      </div>
      <div className="text-right">
        <div className={`font-bold ${
          transaction.type === 'income' ? 'text-green-500' : 'text-gray-100'
        }`}>
          {transaction.type === 'income' ? '+' : '-'} Rp {transaction.amount.toLocaleString('id-ID')}
        </div>
        <div className="text-[10px] text-gray-500 uppercase tracking-tighter">
          {new Date(transaction.timestamp).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};
