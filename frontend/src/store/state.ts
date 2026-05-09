export type TransactionType = "income" | "expense";

export interface User {
  id: string;
  username: string;
  initialBalance: number;
  createdAt: number;
}

export interface Transaction {
  id: string;
  userId: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  timestamp: number;
  date?: string | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  type: "text" | "confirmation" | "insight";
  pendingTransaction?: Partial<Transaction>;
  status?: "pending" | "confirmed" | "canceled";
  timestamp: number;
}

export interface AppState {
  users: User[];
  currentUser: User | null;
  messages: ChatMessage[];
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

export const initialState: AppState = {
  users: [],
  currentUser: null,
  messages: [
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am Catat AI, your personal finance assistant. How can I help you today?",
      type: "text",
      timestamp: Date.now(),
    },
  ],
  transactions: [],
  isLoading: false,
  error: null,
};
