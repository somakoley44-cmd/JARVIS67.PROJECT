
import React, { useState, useEffect, useRef } from 'react';
import ChatMessageComponent from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { getJarvisResponse } from './components/services/geminiService';
import { ChatMessage, MessageSender } from './types';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      setMessages([
          {
              id: 'initial-message',
              text: 'Hello. I am J.A.R.V.I.S. How can I assist you today?',
              sender: MessageSender.JARVIS,
              sources: []
          }
      ]);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      text,
      sender: MessageSender.USER,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const { text: jarvisText, sources } = await getJarvisResponse(text);
    
    const jarvisMessage: ChatMessage = {
      id: `jarvis-${Date.now()}`,
      text: jarvisText,
      sender: MessageSender.JARVIS,
      sources,
    };
    
    setMessages(prev => [...prev, jarvisMessage]);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-md h-[95vh] max-h-[800px] mx-auto bg-slate-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden border-4 border-slate-700/50 font-sans">
      <header className="bg-slate-800/80 backdrop-blur-sm p-4 text-center border-b border-slate-700">
        <h1 className="text-xl font-bold text-cyan-400 tracking-wider">J.A.R.V.I.S.</h1>
        <p className="text-xs text-slate-400">Personal AI Assistant</p>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <ChatMessageComponent key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-start gap-3 justify-start">
             <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border-2 border-slate-600">
                <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
             </div>
             <div className="max-w-xs md:max-w-md rounded-2xl p-4 bg-slate-800 rounded-bl-none text-slate-400 italic">
                Thinking...
             </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </main>

      <footer className="shrink-0">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;
