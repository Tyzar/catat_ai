import { ChatMessage, Transaction } from './state';

export type AppIntent =
  | { type: 'SEND_MESSAGE'; payload: string }
  | { type: 'UPLOAD_RECEIPT'; payload: File }
  | { type: 'ADD_ASSISTANT_MESSAGE'; payload: ChatMessage }
  | { type: 'CONFIRM_TRANSACTION'; payload: { messageId: string; transaction: Transaction } }
  | { type: 'CANCEL_TRANSACTION'; payload: string }
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };
