import React, { useEffect, useState } from 'react';
import { useAppContext } from '../store/context';
import { BalanceCard } from '../ui/dashboard/BalanceCard';
import { ApiService } from '../services/api.service';
import { Lightbulb, TrendingUp } from 'lucide-react';

export const DashboardFeature: React.FC = () => {
  const { state } = useAppContext();
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const totalIncome = state.transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const totalExpense = state.transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const balance = totalIncome - totalExpense;

  useEffect(() => {
    if (state.transactions.length > 0 && !insight) {
      fetchInsight();
    }
  }, [state.transactions]);

  const fetchInsight = async () => {
    setLoadingInsight(true);
    try {
      const recent = state.transactions.slice(0, 10);
      const result = await ApiService.generateInsight(recent);
      setInsight(result.insight);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingInsight(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold font-display">Dashboard</h2>
        <p className="text-gray-400">Overview of your finances</p>
      </header>

      <BalanceCard balance={balance} income={totalIncome} expense={totalExpense} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 border-secondary/20">
          <div className="flex items-center gap-3 mb-4 text-secondary">
            <Lightbulb size={20} />
            <h3 className="font-semibold uppercase tracking-wider text-sm">AI Insight</h3>
          </div>
          <p className="text-lg leading-relaxed italic text-gray-200">
            {loadingInsight ? 'Generating insight...' : (insight || 'Start adding transactions to get AI-powered insights!')}
          </p>
        </div>

        <div className="glass-card p-6 border-accent/20">
          <div className="flex items-center gap-3 mb-4 text-accent">
            <TrendingUp size={20} />
            <h3 className="font-semibold uppercase tracking-wider text-sm">Spending Activity</h3>
          </div>
          <div className="h-24 flex items-end gap-2 px-2">
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <div key={i} className="flex-1 bg-white/10 rounded-t-lg transition-all hover:bg-accent/50 group relative" style={{ height: `${h}%` }}>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface p-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                  {h}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-medium px-1">
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>
          </div>
        </div>
      </div>
    </div>
  );
};
