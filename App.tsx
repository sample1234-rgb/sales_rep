import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { Loader } from './components/Loader';
import { analyzeTicket } from './services/geminiService';
import type { ChatMessage as ChatMessageType, AnalysisStatus } from './types';
import { BotIcon } from './components/icons';

const initialMessage: ChatMessageType = {
  id: 'init',
  role: 'assistant',
  content: "Hello! I'm your AI Customer Support Assistant. Please paste a customer ticket below to get started.",
};

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessageType[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const addSystemMessage = (text: string) => {
    const systemMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'system',
      content: text,
    };
    setMessages(prev => [...prev, systemMessage]);
  };

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const analysis = await analyzeTicket(inputText);
      const assistantMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: {
          analysis,
          status: 'pending',
        },
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: err instanceof Error ? err.message : 'An unknown error occurred. Please try again.',
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateMessageStatus = (messageId: string, status: AnalysisStatus) => {
    setMessages(prev =>
      prev.map(msg => {
        if (msg.id === messageId && typeof msg.content === 'object' && 'status' in msg.content) {
          const newContent = { ...msg.content, status };
          return { ...msg, content: newContent };
        }
        return msg;
      })
    );
  };
  
  const handleApprove = (messageId: string) => {
    updateMessageStatus(messageId, 'approved');
    addSystemMessage('✅ Response approved and sent to customer.');
  };

  const handleReject = (messageId: string) => {
    updateMessageStatus(messageId, 'rejected');
    addSystemMessage('❌ Response rejected.');
  };

  const handleEdit = (messageId: string) => {
    updateMessageStatus(messageId, 'editing');
  };
  
  const handleCancelEdit = (messageId: string) => {
    updateMessageStatus(messageId, 'pending');
  };
  
  const handleSaveEdit = (messageId: string, newResponseText: string) => {
     setMessages(prev =>
      prev.map(msg => {
        if (msg.id === messageId && typeof msg.content === 'object' && 'analysis' in msg.content) {
            const updatedAnalysis = { ...msg.content.analysis, draft_response: newResponseText };
            const updatedContent = { analysis: updatedAnalysis, status: 'approved' as AnalysisStatus };
            return { ...msg, content: updatedContent };
        }
        return msg;
      })
    );
    addSystemMessage('✅ Edited response approved and sent to customer.');
  };


  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 antialiased flex flex-col">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-4">
            <BotIcon className="w-8 h-8 text-indigo-500" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              AI Support Assistant
            </h1>
          </div>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col">
        <div className="flex-1 overflow-y-auto pr-4 -mr-4 space-y-6">
          {messages.map((msg) => (
            <ChatMessage 
              key={msg.id} 
              message={msg}
              onApprove={handleApprove}
              onReject={handleReject}
              onEdit={handleEdit}
              onSaveEdit={handleSaveEdit}
              onCancelEdit={handleCancelEdit}
            />
          ))}
          {isLoading && <Loader />}
          <div ref={messagesEndRef} />
        </div>

        <div className="mt-8">
          <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
        </div>
      </main>
      
      <footer className="text-center py-4 text-sm text-slate-500 dark:text-slate-500 border-t border-slate-200 dark:border-slate-700">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
