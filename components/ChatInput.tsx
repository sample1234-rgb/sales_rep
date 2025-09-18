
import React, { useState, useRef } from 'react';
import { SendIcon } from './icons';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSend(text);
      setText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  
  const exampleTicket = "Hi there, I was just charged for a Pro subscription, but I thought I canceled it last month. Can you please check my account and issue a refund? My email is jane.smith@email.com.";

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4">
      <form onSubmit={handleSubmit} className="flex items-start gap-4">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste customer ticket here or load an example..."
          className="w-full flex-1 p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 resize-none"
          disabled={isLoading}
          rows={2}
          aria-label="Chat input"
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="p-3 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 disabled:bg-indigo-400 dark:disabled:bg-indigo-500 disabled:cursor-not-allowed transition-all duration-200"
          aria-label="Send message"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </form>
       <div className="mt-2 text-right">
            <button
                type="button"
                onClick={() => setText(exampleTicket)}
                className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-50"
                disabled={isLoading}
            >
                Load Example Ticket
            </button>
        </div>
    </div>
  );
};
