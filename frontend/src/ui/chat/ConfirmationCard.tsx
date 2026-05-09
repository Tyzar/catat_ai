import React from 'react';
import { Button } from '../Button';
import { Transaction } from '../../store/state';
import { Check, X } from 'lucide-react';

interface ConfirmationCardProps {
  transaction: Partial<Transaction>;
  status?: 'pending' | 'confirmed' | 'canceled';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationCard: React.FC<ConfirmationCardProps> = ({ 
  transaction, 
  status = 'pending',
  onConfirm, 
  onCancel 
}) => {
  const isConfirmed = status === 'confirmed';
  const isCanceled = status === 'canceled';

  return (
    <div className="glass-card p-4 w-full max-w-xs border-primary/20">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-lg">{transaction.title}</h3>
          <p className="text-sm text-gray-400">{transaction.category}</p>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold uppercase ${
          transaction.type === 'income' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
        }`}>
          {transaction.type}
        </div>
      </div>
      
      <div className="text-2xl font-bold mb-6">
        {transaction.type === 'expense' ? '-' : '+'}
        Rp {transaction.amount?.toLocaleString('id-ID')}
      </div>

      {status === 'pending' ? (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="sm" onClick={onCancel} className="flex items-center justify-center gap-2">
            <X size={16} /> Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={onConfirm} className="flex items-center justify-center gap-2">
            <Check size={16} /> Confirm
          </Button>
        </div>
      ) : (
        <div className={`text-center py-2 rounded-lg font-medium ${
          isConfirmed ? 'bg-primary/20 text-primary' : 'bg-gray-500/20 text-gray-400 line-through'
        }`}>
          {isConfirmed ? 'Transaction Confirmed' : 'Transaction Canceled'}
        </div>
      )}
    </div>
  );
};
