import type { Transaction, User } from '../store/state';

const TRANSACTIONS_KEY = 'catat_ai_transactions';
const USERS_KEY = 'catat_ai_users';
const CURRENT_USER_KEY = 'catat_ai_current_user';

export const StorageService = {
  // User Management
  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  // Session Management
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  // Transaction Management (Isolated by userId)
  saveTransactions: (transactions: Transaction[]) => {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  },
  getTransactions: (userId: string): Transaction[] => {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    const allTransactions: Transaction[] = data ? JSON.parse(data) : [];
    
    // For testing: filter current user's plus dummies
    return allTransactions.filter(t => t.userId === userId || t.userId === 'dummy');
  },
  
  saveAllTransactions: (transactions: Transaction[]) => {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  },
  getAllTransactions: (): Transaction[] => {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    return data ? JSON.parse(data) : [];
  }
};
