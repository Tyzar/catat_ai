import React, { useRef, useEffect } from 'react';
import { useAppContext } from '../store/context';
import { ChatBubble } from '../ui/chat/ChatBubble';
import { ChatInput } from '../ui/chat/ChatInput';
import { ConfirmationCard } from '../ui/chat/ConfirmationCard';
import { ApiService } from '../services/api.service';
import type { ChatMessage, Transaction } from '../store/state';

export const ChatFeature: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [state.messages]);

  const handleSend = async (content: string) => {
    dispatch({ type: 'SEND_MESSAGE', payload: content });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      const result = await ApiService.parseTransaction(content);
      const message: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: `I've parsed your transaction: ${result.title}. Does this look correct?`,
        type: 'confirmation',
        pendingTransaction: result,
        status: 'pending',
        timestamp: Date.now(),
      };
      dispatch({ type: 'ADD_ASSISTANT_MESSAGE', payload: message });
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const handleUpload = async (file: File) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const result = await ApiService.scanReceipt(file);
      const message: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: `I found a receipt from ${result.title}. Should I save it?`,
        type: 'confirmation',
        pendingTransaction: result,
        status: 'pending',
        timestamp: Date.now(),
      };
      dispatch({ type: 'ADD_ASSISTANT_MESSAGE', payload: message });
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const handleConfirm = (messageId: string, pending: Partial<Transaction>) => {
    if (!state.currentUser) return;

    const transaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      userId: state.currentUser.id,
      title: pending.title || 'Untitled',
      amount: pending.amount || 0,
      type: pending.type || 'expense',
      category: pending.category || 'Others',
      timestamp: Date.now(),
      date: pending.date
    };

    dispatch({ type: 'CONFIRM_TRANSACTION', payload: { messageId, transaction } });
    
    // System reply with balance info
    const newTransactions = [transaction, ...state.transactions];
    const totalIncome = newTransactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = newTransactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    
    const balance = state.currentUser.initialBalance + totalIncome - totalExpense;
    
    setTimeout(() => {
      dispatch({ 
        type: 'ADD_ASSISTANT_MESSAGE', 
        payload: {
          id: Math.random().toString(36).substr(2, 9),
          role: 'assistant',
          content: `Saved! Your current balance is Rp ${balance.toLocaleString('id-ID')}.`,
          type: 'text',
          timestamp: Date.now(),
        }
      });
    }, 500);
  };

  const handleCancel = (messageId: string) => {
    dispatch({ type: 'CANCEL_TRANSACTION', payload: messageId });
  };

  const handleEdit = (messageId: string, updates: Partial<Transaction>) => {
    dispatch({ type: 'EDIT_PENDING_TRANSACTION', payload: { messageId, updates } });
  };

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {state.messages.map((msg) => (
          <div key={msg.id}>
            <ChatBubble role={msg.role}>
              {msg.content}
            </ChatBubble>
            {msg.type === 'confirmation' && msg.pendingTransaction && (
              <div className="flex justify-start mb-4">
                <ConfirmationCard 
                  transaction={msg.pendingTransaction} 
                  status={msg.status}
                  onConfirm={() => handleConfirm(msg.id, msg.pendingTransaction!)}
                  onCancel={() => handleCancel(msg.id)}
                  onEdit={(updates) => handleEdit(msg.id, updates)}
                />
              </div>
            )}
          </div>
        ))}
        {state.isLoading && (
          <ChatBubble role="assistant" className="animate-pulse">
            Thinking...
          </ChatBubble>
        )}
      </div>
      <ChatInput onSend={handleSend} onUpload={handleUpload} isLoading={state.isLoading} />
    </div>
  );
};
