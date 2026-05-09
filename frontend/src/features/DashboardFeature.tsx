import React from 'react';
import { useAppContext } from '../store/context';
import { BalanceCard } from '../ui/dashboard/BalanceCard';
import { TransactionItem } from '../ui/transaction/TransactionItem';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';

interface DashboardFeatureProps {
  onNavigate?: (tab: 'chat' | 'dashboard' | 'history') => void;
}

export const DashboardFeature: React.FC<DashboardFeatureProps> = ({ onNavigate }) => {
  const { state } = useAppContext();
  
  const totalIncome = state.transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
    
  const totalExpense = state.transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const initialBalance = state.currentUser?.initialBalance || 0;
  const balance = initialBalance + totalIncome - totalExpense;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 pb-24 md:pb-8">
      <header className="flex justify-between items-end">
        <div>
          <p className="text-gray-400 font-medium">Financial Overview</p>
          <h2 className="text-3xl font-bold font-display">Welcome, {state.currentUser?.username}!</h2>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BalanceCard 
          title="Total Balance" 
          amount={balance} 
          icon={<Target className="text-primary" />}
        />
        <BalanceCard 
          title="Income" 
          amount={totalIncome} 
          icon={<TrendingUp className="text-green-500" />}
          variant="secondary"
        />
        <BalanceCard 
          title="Expenses" 
          amount={totalExpense} 
          icon={<TrendingDown className="text-red-500" />}
          variant="secondary"
        />
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold font-display">Recent Activity</h3>
          <button 
            onClick={() => onNavigate?.('history')}
            className="text-primary text-sm font-medium hover:underline"
          >
            View All
          </button>
        </div>
        <div className="space-y-4">
          {state.transactions.slice(0, 10).map((t) => (
            <TransactionItem key={t.id} transaction={t} />
          ))}
          {state.transactions.length === 0 && (
            <div className="text-center py-12 glass-card border-dashed border-white/10">
              <p className="text-gray-400">No transactions yet. Start chatting with AI to add some!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
