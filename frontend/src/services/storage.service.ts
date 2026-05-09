import { Transaction } from '../store/state';

const TRANSACTIONS_KEY = 'catat_ai_transactions';

export const StorageService = {
  saveTransactions: (transactions: Transaction[]) => {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  },

  getTransactions: (): Transaction[] => {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    return data ? JSON.parse(data) : [];
  }
};
