import React, { useState, useRef } from 'react';
import { Send, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Button } from '../Button';

interface ChatInputProps {
  onSend: (message: string) => void;
  onUpload: (file: File) => void;
  isLoading?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, onUpload, isLoading }) => {
  const [input, setInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && !isLoading) {
      onUpload(file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 p-4 glass-card rounded-b-none border-x-0 border-b-0">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      <Button 
        type="button" 
        variant="ghost" 
        size="sm" 
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
        className="p-2 h-11 w-11 shrink-0 flex items-center justify-center"
      >
        <ImageIcon size={20} />
      </Button>
      <div className="flex-1 relative">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your transaction..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors pr-12"
          disabled={isLoading}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <Button 
            type="submit" 
            variant="ghost" 
            size="sm" 
            disabled={!input.trim() || isLoading}
            className="p-1 h-8 w-8 flex items-center justify-center text-primary"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </Button>
        </div>
      </div>
    </form>
  );
};
