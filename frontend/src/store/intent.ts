import type { ChatMessage, Transaction, User } from './state';

export type AppIntent =
  | { type: 'SEND_MESSAGE'; payload: string }
  | { type: 'UPLOAD_RECEIPT'; payload: File }
  | { type: 'ADD_ASSISTANT_MESSAGE'; payload: ChatMessage }
  | { type: 'CONFIRM_TRANSACTION'; payload: { messageId: string; transaction: Transaction } }
  | { type: 'CANCEL_TRANSACTION'; payload: string }
  | { type: 'EDIT_PENDING_TRANSACTION'; payload: { messageId: string; updates: Partial<Transaction> } }
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SIGN_UP'; payload: User }
  | { type: 'SIGN_IN'; payload: string } // payload is userId
  | { type: 'LOGOUT' }
  | { type: 'SET_USERS'; payload: User[] }
  | { type: 'SET_CURRENT_USER'; payload: User | null };
