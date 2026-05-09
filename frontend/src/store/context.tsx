import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, initialState } from './state';
import { AppIntent } from './intent';
import { appReducer } from './reducer';
import { StorageService } from '../services/storage.service';

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppIntent>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data from storage
  useEffect(() => {
    const transactions = StorageService.getTransactions();
    dispatch({ type: 'SET_TRANSACTIONS', payload: transactions });
  }, []);

  // Sync transactions to storage
  useEffect(() => {
    StorageService.saveTransactions(state.transactions);
  }, [state.transactions]);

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
