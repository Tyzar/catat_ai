import React from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
  income: number;
  expense: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance, income, expense }) => {
  return (
    <div className="glass-card p-6 border-primary/20 bg-gradient-to-br from-surface to-primary/5">
      <div className="flex items-center gap-3 mb-2 text-gray-400">
        <Wallet size={18} />
        <span className="text-sm font-medium uppercase tracking-wider">Current Balance</span>
      </div>
      <div className="text-3xl font-bold mb-6">
        Rp {balance.toLocaleString('id-ID')}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <div className="flex items-center gap-2 text-green-500 mb-1">
            <ArrowUpRight size={16} />
            <span className="text-xs font-semibold uppercase">Income</span>
          </div>
          <div className="font-bold text-gray-100">
            Rp {income.toLocaleString('id-ID')}
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <div className="flex items-center gap-2 text-red-500 mb-1">
            <ArrowDownRight size={16} />
            <span className="text-xs font-semibold uppercase">Expense</span>
          </div>
          <div className="font-bold text-gray-100">
            Rp {expense.toLocaleString('id-ID')}
          </div>
        </div>
      </div>
    </div>
  );
};
