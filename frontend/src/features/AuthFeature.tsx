import React, { useState } from 'react';
import { useAppContext } from '../store/context';
import { Button } from '../ui/Button';
import { Wallet, LogIn, UserPlus } from 'lucide-react';
import type { User } from '../store/state';

export const AuthFeature: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [initialBalance, setInitialBalance] = useState('0');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Username is required');
      return;
    }

    if (isLogin) {
      const user = state.users.find(u => u.username.toLowerCase() === username.toLowerCase());
      if (user) {
        dispatch({ type: 'SIGN_IN', payload: user.id });
      } else {
        setError('User not found. Try registering!');
      }
    } else {
      if (state.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        setError('Username already exists');
        return;
      }
      
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        username: username.trim(),
        initialBalance: parseFloat(initialBalance) || 0,
        createdAt: Date.now(),
      };
      dispatch({ type: 'SIGN_UP', payload: newUser });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md glass-card p-8 border-primary/20 bg-gradient-to-br from-surface to-primary/5">
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-4">
            <Wallet size={32} />
          </div>
          <h1 className="text-3xl font-bold font-display text-center">Catat AI</h1>
          <p className="text-gray-400 text-center mt-2">
            {isLogin ? 'Welcome back! Sign in to continue.' : 'Start your financial journey today.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
              placeholder="Enter your username"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Initial Balance (Rp)</label>
              <input
                type="number"
                value={initialBalance}
                onChange={(e) => setInitialBalance(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="0"
              />
            </div>
          )}

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <Button type="submit" className="w-full h-12 flex items-center justify-center gap-2 mt-4">
            {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    </div>
  );
};
