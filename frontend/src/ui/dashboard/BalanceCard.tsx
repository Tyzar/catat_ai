import React from 'react';

interface BalanceCardProps {
  title: string;
  amount: number;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ 
  title, 
  amount, 
  icon, 
  variant = 'primary' 
}) => {
  return (
    <div className={`glass-card p-6 border-white/10 ${
      variant === 'primary' 
        ? 'bg-gradient-to-br from-surface to-primary/10 border-primary/20' 
        : 'bg-surface/50'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-white/5 rounded-lg">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-bold font-display">
          Rp {amount.toLocaleString('id-ID')}
        </h3>
      </div>
    </div>
  );
};
