import React from 'react';
import type { ChatMessage as ChatMessageType } from '../types';
import { AnalysisResult } from './AnalysisResult';
import { BotIcon, UserIcon } from './icons';

interface ChatMessageProps {
  message: ChatMessageType;
  onApprove: (messageId: string) => void;
  onReject: (messageId: string) => void;
  onEdit: (messageId: string) => void;
  onSaveEdit: (messageId: string, newResponse: string) => void;
  onCancelEdit: (messageId: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onApprove, onReject, onEdit, onSaveEdit, onCancelEdit }) => {
  
  const renderContent = () => {
    if (typeof message.content === 'string') {
      return (
        <div className={`whitespace-pre-wrap ${message.isError ? 'text-red-700 dark:text-red-400' : ''}`}>
          {message.content}
        </div>
      );
    }
    // Type guard for AnalysisContent
    if (typeof message.content === 'object' && 'analysis' in message.content) {
      return (
        <AnalysisResult
          result={message.content.analysis}
          status={message.content.status}
          onApprove={() => onApprove(message.id)}
          onReject={() => onReject(message.id)}
          onEdit={() => onEdit(message.id)}
          onSaveEdit={(newText) => onSaveEdit(message.id, newText)}
          onCancelEdit={() => onCancelEdit(message.id)}
        />
      );
    }
    return null;
  };

  if (message.role === 'system') {
    return (
      <div className="text-center text-sm text-slate-500 dark:text-slate-400 my-2 animate-fade-in">
        {typeof message.content === 'string' ? message.content : null}
      </div>
    );
  }

  if (message.role === 'assistant') {
    return (
      <div className="flex items-end gap-3 animate-fade-in">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-full self-start">
          <BotIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
        </div>
        <div className={`w-full max-w-2xl p-4 rounded-lg rounded-bl-none ${message.isError ? 'bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-700' : 'bg-slate-100 dark:bg-slate-800'}`}>
          {renderContent()}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-3 justify-end animate-fade-in">
      <div className="w-full max-w-2xl bg-indigo-600 text-white p-4 rounded-lg rounded-br-none">
        <p className="whitespace-pre-wrap">{typeof message.content === 'string' ? message.content : null}</p>
      </div>
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-indigo-200 dark:bg-indigo-900 rounded-full">
        <UserIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-300" />
      </div>
    </div>
  );
};
