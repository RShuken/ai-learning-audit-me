'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import AuditReport from '@/components/AuditReport';
import LoadingAnimation from '@/components/LoadingAnimation';
import { Message, AuditReport as AuditReportType } from '@/lib/types';
import { demoConversations } from '@/lib/demoConversations';
import { getDemoAuditReport } from '@/lib/demoAuditReports';

export default function Home() {
  const [stage, setStage] = useState<'start' | 'chat' | 'generating' | 'report'>('start');
  const [auditReport, setAuditReport] = useState<AuditReportType | null>(null);
  const [demoId, setDemoId] = useState<string | undefined>(undefined);

  const handleChatComplete = async (messages: Message[]) => {
    setStage('generating');

    try {
      // Check if this is a demo - if so, load static report instead of API call
      if (demoId) {
        const demoReport = getDemoAuditReport(demoId);
        if (demoReport) {
          // Simulate loading delay for realism
          await new Promise(resolve => setTimeout(resolve, 2000));
          setAuditReport(demoReport);
          setStage('report');
          return;
        }
      }

      // Regular API call for real audits
      const response = await fetch('/api/generate-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      const report = await response.json();
      setAuditReport(report);
      setStage('report');
    } catch (error) {
      console.error('Error generating audit:', error);
      alert('Failed to generate audit. Please try again.');
      setStage('chat');
    }
  };

  const handleStartOver = () => {
    setStage('start');
    setAuditReport(null);
    setDemoId(undefined);
  };

  const startRealAudit = () => {
    setDemoId(undefined);
    setStage('chat');
  };

  const startDemo = (id: string) => {
    setDemoId(id);
    setStage('chat');
  };

  return (
    <main className="min-h-screen w-screen">
      {stage === 'start' && (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col items-center justify-start px-6 py-12 overflow-y-auto">
          <div className="mb-8 text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
              <span className="text-4xl font-bold text-white">S</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              AI Learning Audit Me
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Discover how AI can transform your work
            </p>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Chat with Scout to get a personalized audit of AI opportunities tailored to your role and tasks
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={startRealAudit}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Start Your Audit 🚀
            </button>
            <button
              onClick={() => {}}
              className="px-8 py-4 bg-white text-purple-600 border-2 border-purple-500 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Watch a Demo 🎬
            </button>
          </div>

          <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Choose a Demo Role</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {demoConversations.map((demo) => (
                <button
                  key={demo.id}
                  onClick={() => startDemo(demo.id)}
                  className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl hover:from-purple-100 hover:to-blue-100 transition-all duration-200 transform hover:scale-105 hover:shadow-lg text-left border border-purple-200"
                >
                  <div className="text-4xl mb-3">{demo.icon}</div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{demo.title}</h3>
                  <p className="text-sm text-gray-600">{demo.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {stage === 'chat' && (
        <div className="h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden">
          <ChatInterface onComplete={handleChatComplete} demoId={demoId} />
        </div>
      )}

      {stage === 'generating' && (
        <div className="h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col items-center justify-center overflow-hidden">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-2xl animate-pulse-slow">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold gradient-text mb-4">
                Crafting Your Personalized Audit
              </h2>
              <p className="text-gray-600 mb-6">
                Analyzing your work patterns and identifying AI opportunities...
              </p>
              <LoadingAnimation text="This will take about 15-30 seconds" />
            </div>
            <div className="max-w-md mx-auto space-y-3 text-left">
              <div className="flex items-center space-x-3 animate-fade-in-up">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Mapping your tasks and responsibilities</span>
              </div>
              <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Identifying AI integration opportunities</span>
              </div>
              <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Curating learning resources for your level</span>
              </div>
              <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Building your personalized action plan</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {stage === 'report' && auditReport && (
        <AuditReport report={auditReport} onStartOver={handleStartOver} />
      )}
    </main>
  );
}
