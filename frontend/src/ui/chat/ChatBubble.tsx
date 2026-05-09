import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  children: React.ReactNode;
  className?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ role, children, className }) => {
  return (
    <div className={cn(
      'flex mb-4',
      role === 'user' ? 'justify-end' : 'justify-start',
      className
    )}>
      <div className={cn(
        role === 'user' ? 'user-bubble' : 'ai-bubble'
      )}>
        {children}
      </div>
    </div>
  );
};
