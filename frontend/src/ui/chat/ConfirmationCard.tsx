import React, { useState } from 'react';
import { Button } from '../Button';
import type { Transaction } from '../../store/state';
import { Check, X, Edit2, Save } from 'lucide-react';

interface ConfirmationCardProps {
  transaction: Partial<Transaction>;
  status?: 'pending' | 'confirmed' | 'canceled';
  onConfirm: () => void;
  onCancel: () => void;
  onEdit: (updates: Partial<Transaction>) => void;
}

export const ConfirmationCard: React.FC<ConfirmationCardProps> = ({ 
  transaction, 
  status = 'pending',
  onConfirm, 
  onCancel,
  onEdit
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(transaction.title || '');
  const [editedAmount, setEditedAmount] = useState(transaction.amount?.toString() || '0');
  const [editedCategory, setEditedCategory] = useState(transaction.category || 'Others');
  const [editedType, setEditedType] = useState(transaction.type || 'expense');

  const isPending = status === 'pending';
  const isConfirmed = status === 'confirmed';

  const handleSave = () => {
    onEdit({
      title: editedTitle,
      amount: parseFloat(editedAmount) || 0,
      category: editedCategory,
      type: editedType as any
    });
    setIsEditing(false);
  };

  const categories = [
    'Food & Beverage', 'Transport', 'Salary', 'Shopping', 
    'Entertainment', 'Utilities', 'Healthcare', 'Others'
  ];

  return (
    <div className="glass-card p-4 w-full max-w-[300px] border-primary/20 relative overflow-hidden">
      {/* Header Section */}
      <div className={`flex ${isEditing ? 'flex-col gap-3' : 'justify-between items-start gap-2'} mb-4`}>
        <div className="flex-1 min-w-0 w-full">
          {/* Title & Edit Toggle */}
          <div className="flex items-center gap-2 mb-1">
            {isEditing ? (
              <div className="flex-1">
                <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Title</label>
                <input 
                  type="text" 
                  value={editedTitle} 
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="Transaction title"
                />
              </div>
            ) : (
              <>
                <h3 className="font-semibold text-base truncate leading-tight flex-1">{transaction.title}</h3>
                {isPending && (
                  <button 
                    onClick={() => setIsEditing(true)} 
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 shrink-0"
                  >
                    <Edit2 size={12} />
                  </button>
                )}
              </>
            )}
          </div>
          
          {/* Category Dropdown/Label */}
          {isEditing ? (
            <div className="mt-3">
              <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Category</label>
              <select 
                value={editedCategory} 
                onChange={(e) => setEditedCategory(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors appearance-none cursor-pointer"
              >
                {categories.map(c => <option key={c} value={c} className="bg-surface">{c}</option>)}
              </select>
            </div>
          ) : (
            <p className="text-xs text-gray-400 truncate">{transaction.category}</p>
          )}
        </div>

        {/* Type Selector (Stacked in edit mode, side-by-side in view mode) */}
        <div className={isEditing ? 'w-full' : 'shrink-0'}>
          {isEditing ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setEditedType('expense')}
                className={`py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  editedType === 'expense' 
                    ? 'bg-red-500/20 text-red-500 border border-red-500/30' 
                    : 'bg-white/5 text-gray-500 border border-transparent'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => setEditedType('income')}
                className={`py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  editedType === 'income' 
                    ? 'bg-green-500/20 text-green-500 border border-green-500/30' 
                    : 'bg-white/5 text-gray-500 border border-transparent'
                }`}
              >
                Income
              </button>
            </div>
          ) : (
            <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
              transaction.type === 'income' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
            }`}>
              {transaction.type}
            </div>
          )}
        </div>
      </div>
      
      {/* Amount Section */}
      <div className="mb-6">
        {isEditing && <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Amount</label>}
        <div className="text-xl font-bold flex items-center overflow-hidden">
          <span className="shrink-0">{isEditing ? '' : (transaction.type === 'expense' ? '-' : '+')}</span>
          {isEditing ? (
            <div className="flex items-center border-b border-white/20 focus-within:border-primary/50 transition-colors w-full">
              <span className="text-xs mr-2 shrink-0 text-gray-400">Rp</span>
              <input 
                type="number" 
                value={editedAmount} 
                onChange={(e) => setEditedAmount(e.target.value)}
                className="bg-transparent focus:outline-none w-full py-1 text-lg font-bold"
              />
            </div>
          ) : (
            <span className="ml-1 truncate font-display">Rp {transaction.amount?.toLocaleString('id-ID')}</span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      {isPending ? (
        <div className="flex flex-col gap-2">
          {isEditing ? (
            <Button 
              variant="primary" 
              size="sm" 
              onClick={handleSave} 
              className="w-full flex items-center justify-center gap-2 h-10 rounded-xl"
            >
              <Save size={14} /> Update Result
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={onCancel} className="flex items-center justify-center gap-1.5 h-10 rounded-xl">
                <X size={14} /> Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={onConfirm} className="flex items-center justify-center gap-1.5 h-10 rounded-xl">
                <Check size={14} /> Confirm
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className={`text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
          isConfirmed ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-gray-500/10 text-gray-500 border border-white/5 line-through'
        }`}>
          {isConfirmed ? 'Transaction Confirmed' : 'Transaction Canceled'}
        </div>
      )}
    </div>
  );


};
