import { AppState } from './state';
import { AppIntent } from './intent';

export const appReducer = (state: AppState, action: AppIntent): AppState => {
  switch (action.type) {
    case 'SEND_MESSAGE':
      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: Math.random().toString(36).substr(2, 9),
            role: 'user',
            content: action.payload,
            type: 'text',
            timestamp: Date.now(),
          },
        ],
      };
    case 'ADD_ASSISTANT_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };
    case 'CONFIRM_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload.transaction, ...state.transactions],
        messages: state.messages.map((m) =>
          m.id === action.payload.messageId
            ? { ...m, status: 'confirmed' as const }
            : m
        ),
      };
    case 'CANCEL_TRANSACTION':
      return {
        ...state,
        messages: state.messages.map((m) =>
          m.id === action.payload
            ? { ...m, status: 'canceled' as const }
            : m
        ),
      };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};
