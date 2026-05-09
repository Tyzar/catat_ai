export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  timestamp: number;
  date?: string | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type: 'text' | 'confirmation' | 'insight';
  pendingTransaction?: Partial<Transaction>;
  status?: 'pending' | 'confirmed' | 'canceled';
  timestamp: number;
}

export interface AppState {
  messages: ChatMessage[];
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

export const initialState: AppState = {
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I am Catat AI, your personal finance assistant. How can I help you today?',
      type: 'text',
      timestamp: Date.now(),
    }
  ],
  transactions: [],
  isLoading: false,
  error: null,
};
