
import React from 'react';
import { ChatMessage, MessageSender } from '../types';
import SourceList from './SourceList';
import JarvisIcon from './icons/JarvisIcon';

interface ChatMessageProps {
  message: ChatMessage;
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === MessageSender.USER;

  const formattedText = message.text.split('\n').map((paragraph, index) => (
      <p key={index} className="mb-2 last:mb-0">{paragraph}</p>
  ));

  return (
    <div className={`flex items-start gap-3 w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border-2 border-slate-600">
          <JarvisIcon />
        </div>
      )}
      <div
        className={`max-w-xs md:max-w-md rounded-2xl p-4 text-white ${
          isUser
            ? 'bg-blue-600 rounded-br-none'
            : 'bg-slate-800 rounded-bl-none'
        }`}
      >
        <div className="text-sm md:text-base leading-relaxed">{formattedText}</div>
        {!isUser && message.sources && <SourceList sources={message.sources} />}
      </div>
    </div>
  );
};

export default ChatMessageComponent;
