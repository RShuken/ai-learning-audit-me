'use client';

import { Message } from '@/lib/types';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 message-enter`}>
      <div
        className={`max-w-[80%] rounded-2xl px-6 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
            : 'bg-white text-gray-800 shadow-md border border-gray-100'
        }`}
      >
        {!isUser && (
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm mr-2">
              S
            </div>
            <span className="font-semibold text-sm text-gray-600">Scout</span>
          </div>
        )}
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
