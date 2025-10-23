'use client';

import { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Message } from '@/lib/types';
import { getDemoConversation, DemoMessage } from '@/lib/demoConversations';
import MessageBubble from './MessageBubble';
import LoadingAnimation from './LoadingAnimation';

interface ChatInterfaceProps {
  onComplete: (messages: Message[]) => void;
  demoId?: string;
}

export default function ChatInterface({ onComplete, demoId }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isDemo, setIsDemo] = useState(!!demoId);
  const [demoIndex, setDemoIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const demoTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Demo playback effect
  useEffect(() => {
    if (!isDemo || !demoId || !hasStarted) return;

    const demoConversation = getDemoConversation(demoId);
    if (!demoConversation) return;

    if (demoIndex >= demoConversation.messages.length) {
      // Demo complete, trigger audit generation
      setTimeout(() => {
        onComplete(messages);
      }, 1500);
      return;
    }

    const currentDemoMessage = demoConversation.messages[demoIndex];

    demoTimeoutRef.current = setTimeout(() => {
      setIsLoading(true);

      setTimeout(() => {
        const newMessage: Message = {
          id: uuidv4(),
          role: currentDemoMessage.role,
          content: currentDemoMessage.content,
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, newMessage]);
        setIsLoading(false);
        setDemoIndex(prev => prev + 1);
      }, currentDemoMessage.role === 'assistant' ? 1000 : 500);
    }, currentDemoMessage.delay);

    return () => {
      if (demoTimeoutRef.current) {
        clearTimeout(demoTimeoutRef.current);
      }
    };
  }, [isDemo, demoId, demoIndex, hasStarted, messages, onComplete]);

  // Start demo conversation
  const startDemoConversation = () => {
    setHasStarted(true);
    setIsDemo(true);
    setDemoIndex(0);
  };

  // Send initial greeting
  const startConversation = async () => {
    setHasStarted(true);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [] }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      };

      setMessages([assistantMessage]);
    } catch (error) {
      console.error('Error starting conversation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      };

      const updatedMessages = [...newMessages, assistantMessage];
      setMessages(updatedMessages);

      // Check if conversation is complete
      if (data.isComplete) {
        setTimeout(() => {
          onComplete(updatedMessages);
        }, 1500);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-start demo if demoId is provided
  useEffect(() => {
    if (demoId && !hasStarted) {
      startDemoConversation();
    }
  }, [demoId]);

  // Auto-start regular conversation if no demoId
  useEffect(() => {
    if (!demoId && !hasStarted) {
      startConversation();
    }
  }, []);

  if (!hasStarted && !demoId) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingAnimation />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <LoadingAnimation />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white px-4 py-4">
        {isDemo ? (
          <div className="flex items-center justify-center py-3">
            <div className="flex items-center space-x-2 text-purple-600">
              <svg className="animate-pulse w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Demo in progress...</span>
            </div>
          </div>
        ) : (
          <form onSubmit={sendMessage} className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
