import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import type { AppState } from './state';
import { initialState } from './state';
import type { AppIntent } from './intent';
import { appReducer } from './reducer';
import { StorageService } from '../services/storage.service';

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppIntent>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const isInitialized = useRef(false);

  // Initial Load - Only run once on mount
  useEffect(() => {
    const users = StorageService.getUsers();
    const currentUser = StorageService.getCurrentUser();
    
    if (users.length > 0) {
      dispatch({ type: 'SET_USERS', payload: users });
    }
    
    if (currentUser) {
      dispatch({ type: 'SET_CURRENT_USER', payload: currentUser });
      const transactions = StorageService.getTransactions(currentUser.id);
      dispatch({ type: 'SET_TRANSACTIONS', payload: transactions });
    }
    
    // Mark as initialized after a short delay to let dispatches settle
    setTimeout(() => {
      isInitialized.current = true;
    }, 100);
  }, []);

  // Sync Users - Only if initialized
  useEffect(() => {
    if (!isInitialized.current) return;
    StorageService.saveUsers(state.users);
  }, [state.users]);

  // Sync Current User & Session
  useEffect(() => {
    if (!isInitialized.current) return;
    StorageService.setCurrentUser(state.currentUser);
    if (state.currentUser) {
      const transactions = StorageService.getTransactions(state.currentUser.id);
      dispatch({ type: 'SET_TRANSACTIONS', payload: transactions });
    }
  }, [state.currentUser]);

  // Sync Transactions
  useEffect(() => {
    if (!isInitialized.current || !state.currentUser) return;
    const allTransactions = StorageService.getAllTransactions();
    const otherUserTransactions = allTransactions.filter(t => t.userId !== state.currentUser?.id);
    StorageService.saveAllTransactions([...otherUserTransactions, ...state.transactions]);
  }, [state.transactions, state.currentUser]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
