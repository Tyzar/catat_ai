import type { AppState } from './state';
import { initialState } from './state';
import type { AppIntent } from './intent';

export const appReducer = (state: AppState, action: AppIntent): AppState => {
  switch (action.type) {
    case 'SIGN_UP': {
      const newUsers = [...state.users, action.payload];
      return {
        ...state,
        users: newUsers,
        currentUser: action.payload,
        messages: initialState.messages,
        transactions: [],
      };
    }
    case 'SIGN_IN': {
      const user = state.users.find(u => u.id === action.payload);
      if (!user) return state;
      return {
        ...state,
        currentUser: user,
        messages: initialState.messages,
      };
    }
    case 'LOGOUT':
      return {
        ...initialState,
        users: state.users, // Keep users list
      };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };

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
    case 'EDIT_PENDING_TRANSACTION':
      return {
        ...state,
        messages: state.messages.map(m => 
          m.id === action.payload.messageId 
            ? { ...m, pendingTransaction: { ...m.pendingTransaction, ...action.payload.updates } } 
            : m
        )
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
