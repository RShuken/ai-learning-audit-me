'use client';

import { useState } from 'react';
import { AuditReport as AuditReportType } from '@/lib/types';

interface AuditReportProps {
  report: AuditReportType;
  onStartOver: () => void;
}

export default function AuditReport({ report, onStartOver }: AuditReportProps) {
  const [claimedWins, setClaimedWins] = useState<Set<number>>(new Set());
  const [selectedActivity, setSelectedActivity] = useState('focus');
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const impactColors = {
    high: 'bg-green-100 text-green-900 border-green-400',
    medium: 'bg-yellow-100 text-yellow-900 border-yellow-400',
    low: 'bg-blue-100 text-blue-900 border-blue-400',
  };

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    moderate: 'bg-yellow-100 text-yellow-900',
    advanced: 'bg-red-100 text-red-900',
  };

  const timeActivities = {
    focus: { icon: '🎯', label: 'Deep work', calc: '10+ hours per week' },
    learning: { icon: '📚', label: 'Learning', calc: '2 full courses per month' },
    creative: { icon: '🎨', label: 'Creative work', calc: '520 hours per year' },
    life: { icon: '🌴', label: 'Personal time', calc: '65 extra vacation days' },
    coffee: { icon: '☕', label: 'Coffee breaks', calc: '780 guilt-free breaks' },
  };

  const triggerConfetti = (element: HTMLElement) => {
    const emojis = ['✨', '🎉', '⭐', '💫'];
    for (let i = 0; i < 6; i++) {
      const particle = document.createElement('div');
      particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      particle.className = 'confetti-particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${i * 0.1}s`;
      element.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full mb-6 shadow-xl">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-lg text-gray-600 mb-2">
            Personalized insights for {report.workProfile.role}
          </p>
          <p className="text-sm text-gray-500">
            Generated {new Date(report.generatedAt).toLocaleDateString()}
          </p>
        </div>

        {/* HERO: Time Savings - NEW PROMINENT SECTION */}
        <section className="mb-12 relative overflow-hidden">
          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-3xl shadow-2xl p-12 border-2 border-emerald-200 relative">
            {/* Decorative background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-200/30 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-200/30 to-transparent rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-2">
                  Your AI Impact Potential
                </p>
                <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-emerald">
                  {report.futureVision.timeSavings}
                </h1>
                <p className="text-lg text-gray-600">
                  potential time savings per week
                </p>
              </div>

              {/* Visual breakdown */}
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200 shadow-lg text-center transform hover:scale-105 transition-transform">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <p className="text-3xl font-bold text-gray-800 mb-1">
                    {report.opportunities.quickWins.length}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">Quick Wins</p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200 shadow-lg text-center transform hover:scale-105 transition-transform">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <p className="text-3xl font-bold text-gray-800 mb-1">
                    {report.opportunities.mediumTerm.length}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">Medium-Term</p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200 shadow-lg text-center transform hover:scale-105 transition-transform">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <p className="text-3xl font-bold text-gray-800 mb-1">
                    {report.opportunities.transformative.length}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">Transformative</p>
                </div>
              </div>

              {/* Quality improvements preview */}
              <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200">
                <h3 className="font-semibold text-emerald-800 mb-4 text-center">Quality Improvements You'll Achieve</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {report.futureVision.improvements.map((improvement, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{improvement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Time Calculator */}
        <section className="mb-12">
          <div className="bg-white rounded-2xl p-6 border-2 border-purple-300 hover:border-purple-500 transition-colors shadow-lg">
            <h3 className="font-semibold text-purple-700 mb-4 flex items-center text-lg">
              <span className="text-2xl mr-2">⏰</span>
              What will YOU do with {report.futureVision.timeSavings}?
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
              {Object.entries(timeActivities).map(([key, activity]) => (
                <button
                  key={key}
                  onClick={() => setSelectedActivity(key)}
                  className={`p-3 rounded-lg text-center transition-all transform hover:scale-105 ${
                    selectedActivity === key
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <div className="text-3xl mb-1">{activity.icon}</div>
                  <div className="text-xs font-medium">{activity.label}</div>
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">That's enough time for</p>
              <p className="text-2xl font-bold text-purple-900">
                {timeActivities[selectedActivity as keyof typeof timeActivities].calc}
              </p>
            </div>
          </div>
        </section>

        {/* AI Opportunities - Enhanced with Interactive Elements */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
            <span className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3 text-lg">1</span>
            Your Untapped Time Savings
          </h2>
          <p className="text-gray-600 mb-6">AI opportunities personalized for your role</p>

          {/* Quick Wins */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-green-700 flex items-center">
                <span className="text-2xl mr-2">⚡</span> Quick Wins
              </h3>
              <span className="text-sm font-normal text-gray-500 bg-green-50 px-3 py-1 rounded-full">
                Start here • Lowest effort • Immediate impact
              </span>
            </div>
            <div className="space-y-3">
              {report.opportunities.quickWins.map((opp, idx) => (
                <div
                  key={idx}
                  className={`opportunity-card border-l-4 border-green-500 rounded-lg p-5 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-x-1 relative ${
                    claimedWins.has(idx)
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500 border-green-400'
                      : 'bg-gradient-to-r from-green-50 to-white'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-lg shadow-md">
                        {idx + 1}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h4 className="font-bold text-gray-900 text-lg leading-tight">
                          {opp.task}
                        </h4>
                        <span className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border-2 ${impactColors[opp.impact]} uppercase tracking-wide shadow-sm`}>
                          {opp.impact} impact
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 leading-relaxed mb-4 max-w-3xl">
                        {opp.description}
                      </p>

                      <div className="flex items-start gap-2 bg-green-100/50 rounded-lg p-3 border border-green-200 mb-3">
                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">
                            AI Solution
                          </p>
                          <p className="text-sm font-medium text-gray-800 leading-relaxed">
                            {opp.aiSolution}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          if (!claimedWins.has(idx)) {
                            setClaimedWins(new Set([...claimedWins, idx]));
                            triggerConfetti(e.currentTarget.parentElement!);
                          }
                        }}
                        className={`w-full py-2 rounded-lg font-semibold transition-all ${
                          claimedWins.has(idx)
                            ? 'bg-white/30 text-white cursor-default'
                            : 'bg-green-600 text-white hover:bg-green-700 transform hover:-translate-y-0.5 shadow-md'
                        }`}
                      >
                        {claimedWins.has(idx) ? (
                          <span className="flex items-center justify-center">
                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Claimed! You're doing this
                          </span>
                        ) : (
                          "I'm going to try this! →"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Medium Term */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-yellow-700 mb-4 flex items-center">
              <span className="text-2xl mr-2">📈</span> Medium-Term Gains
            </h3>
            <div className="space-y-4">
              {report.opportunities.mediumTerm.map((opp, idx) => (
                <div key={idx} className="border border-yellow-200 rounded-lg p-4 bg-yellow-50 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">{opp.task}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${impactColors[opp.impact]}`}>
                      {opp.impact.toUpperCase()} IMPACT
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{opp.description}</p>
                  <p className="text-sm font-medium text-yellow-700">→ {opp.aiSolution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transformative */}
          <div>
            <h3 className="text-xl font-semibold text-purple-700 mb-4 flex items-center">
              <span className="text-2xl mr-2">🚀</span> Transformative Changes
            </h3>
            <div className="space-y-4">
              {report.opportunities.transformative.map((opp, idx) => (
                <div key={idx} className="border border-purple-200 rounded-lg p-4 bg-purple-50 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">{opp.task}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${impactColors[opp.impact]}`}>
                      {opp.impact.toUpperCase()} IMPACT
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{opp.description}</p>
                  <p className="text-sm font-medium text-purple-700">→ {opp.aiSolution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work Profile - Moved Down and Simplified */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3">2</span>
            Where You Are Today
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Role</h3>
              <p className="text-gray-600">{report.workProfile.role}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Key Responsibilities</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {report.workProfile.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Time Allocation</h3>
              <p className="text-gray-600">{report.workProfile.timeAllocation}</p>
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3">3</span>
            Your Skills Upgrade Journey
          </h2>

          <div className="mb-6">
            <div className="flex items-center mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full font-semibold text-sm">
                {report.learningPath.level.toUpperCase()} LEVEL
              </span>
              <span className="ml-4 text-gray-600">Time investment: {report.learningPath.timeEstimate}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Skills to Develop</h3>
            <div className="flex flex-wrap gap-2">
              {report.learningPath.skills.map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Recommended Resources</h3>
            <div className="space-y-3">
              {report.learningPath.resources.map((resource, idx) => (
                <div key={idx} className="flex items-start p-3 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h4 className="font-medium text-gray-800">{resource.title}</h4>
                      <span className="ml-3 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                        {resource.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Duration: {resource.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools & Workflows */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3">4</span>
            Your New AI Toolkit
          </h2>

          <div className="mb-8">
            <h3 className="font-semibold text-gray-700 mb-4">AI Tools for You</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {report.tools.recommended.map((tool, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{tool.name}</h4>
                      <p className="text-sm text-gray-600">{tool.category}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${difficultyColors[tool.difficulty]}`}>
                      {tool.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{tool.description}</p>
                  <div className="space-y-1">
                    {tool.useCases.map((useCase, ucIdx) => (
                      <p key={ucIdx} className="text-xs text-gray-500">• {useCase}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Workflow Examples</h3>
            <div className="space-y-4">
              {report.tools.workflows.map((workflow, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h4 className="font-semibold text-gray-800 mb-3">{workflow.title}</h4>
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-600 mb-2">STEPS:</p>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                      {workflow.steps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-600 mb-2">TOOLS USED:</p>
                    <div className="flex flex-wrap gap-2">
                      {workflow.tools.map((tool, tIdx) => (
                        <span key={tIdx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">OUTCOME:</p>
                    <p className="text-sm text-gray-700">{workflow.outcome}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Vision - Enhanced with Better Typography */}
        <section className="mb-12 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl shadow-lg p-8 border-2 border-purple-300">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3">5</span>
            Your Work Life in 90 Days
          </h2>

          <div className="mb-6">
            <div className="prose prose-lg max-w-none">
              <div className="narrative-content bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-purple-200">
                {report.futureVision.narrative.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="narrative-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Action Plan - Enhanced with Interactive Roadmap */}
        <section className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white mr-3">6</span>
            Your Week-by-Week Roadmap
          </h2>

          <div className="relative">
            {/* Animated progress path */}
            <svg className="absolute left-8 top-0 bottom-0 w-1 h-full" style={{ zIndex: 0 }}>
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="1" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="1" />
                </linearGradient>
              </defs>
              <line x1="2" y1="0" x2="2" y2="100%" stroke="url(#pathGradient)" strokeWidth="4" strokeDasharray="8,4" />
            </svg>

            {/* This Week */}
            <div className="relative mb-12 ml-16">
              <div className="absolute -left-20 top-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                1
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
                <h3 className="text-lg font-bold text-green-700 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🎯</span> This Week: Quick Wins!
                </h3>
                {report.actionPlan.immediate.map((action, idx) => (
                  <div key={idx} className="flex items-start p-3 bg-white rounded-lg mb-2 hover:shadow-md transition-shadow group">
                    <input
                      type="checkbox"
                      className="mt-1 mr-3 w-5 h-5 rounded border-green-300 text-green-600 focus:ring-green-500 cursor-pointer"
                    />
                    <span className="text-gray-700 group-hover:text-gray-900">{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 30 Days */}
            <div className="relative mb-12 ml-16">
              <div className="absolute -left-20 top-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                2
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
                <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center">
                  <span className="text-2xl mr-2">📅</span> 30 Days: Building Momentum
                </h3>
                <div className="space-y-2">
                  {report.actionPlan.thirtyDay.map((action, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-lg">
                      <span className="text-gray-700">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 90 Days */}
            <div className="relative ml-16">
              <div className="absolute -left-20 top-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                3
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300 relative overflow-hidden">
                <h3 className="text-lg font-bold text-purple-700 mb-4 flex items-center relative z-10">
                  <span className="text-2xl mr-2">🚀</span> 90 Days: Transformation Complete!
                </h3>
                <div className="space-y-2 relative z-10">
                  {report.actionPlan.ninetyDay.map((action, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-lg">
                      <span className="text-gray-700">{action}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-center relative z-10">
                  <p className="text-white font-semibold">Achievement Unlocked: AI-Powered Professional 🏆</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Footer with Shareable Stats */}
        <div className="text-center space-y-6">
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center">
              <span className="text-2xl mr-2">🎊</span>
              Feeling inspired? Share your AI journey!
            </h3>

            {/* Share Stats Preview */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-white rounded-lg p-3 text-center transform hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-purple-600">{report.futureVision.timeSavings}</div>
                <div className="text-xs text-gray-600">to reclaim</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center transform hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-blue-600">{report.tools.recommended.length}</div>
                <div className="text-xs text-gray-600">tools to try</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center transform hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-green-600">{report.opportunities.quickWins.length}</div>
                <div className="text-xs text-gray-600">quick wins</div>
              </div>
            </div>

            {/* Share Actions */}
            <div className="flex justify-center gap-3 flex-wrap">
              <button
                onClick={() => {
                  const shareText = `I just discovered I can save ${report.futureVision.timeSavings} with AI! 🚀 Check out this personalized AI learning audit.`;
                  navigator.clipboard.writeText(shareText);
                  setCopiedToClipboard(true);
                  setTimeout(() => setCopiedToClipboard(false), 2000);
                }}
                className="px-6 py-3 bg-white border-2 border-purple-300 text-purple-700 rounded-full font-semibold hover:bg-purple-50 transform hover:scale-105 transition-all"
              >
                {copiedToClipboard ? (
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Copied!
                  </span>
                ) : (
                  <>📋 Copy Stats</>
                )}
              </button>

              <button
                onClick={() => window.print()}
                className="px-6 py-3 bg-white border-2 border-purple-300 text-purple-700 rounded-full font-semibold hover:bg-purple-50 transform hover:scale-105 transition-all"
              >
                🖨️ Save as PDF
              </button>
            </div>
          </div>

          <button
            onClick={onStartOver}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-200 relative overflow-hidden group"
          >
            <span className="relative z-10">Start Another Audit →</span>
          </button>

          <p className="text-sm text-gray-600 mt-4">
            Your AI transformation starts now. Every week you wait costs you {report.futureVision.timeSavings} of productive time.
          </p>
        </div>
      </div>

      <style jsx>{`
        .gradient-text-emerald {
          background: linear-gradient(135deg, #059669 0%, #0891b2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .narrative-content {
          font-family: var(--font-family-primary, 'Inter', system-ui, sans-serif);
        }

        .narrative-paragraph {
          font-size: 1.0625rem;
          line-height: 1.75;
          margin-bottom: 1.5rem;
          max-width: 70ch;
          color: #4b5563;
        }

        .narrative-paragraph:last-child {
          margin-bottom: 0;
        }

        .narrative-paragraph:first-letter {
          font-size: 1.5em;
          font-weight: 600;
          color: #7c3aed;
          float: left;
          line-height: 1;
          margin-right: 0.1em;
        }

        @media (max-width: 768px) {
          .narrative-paragraph {
            font-size: 1rem;
            line-height: 1.65;
            max-width: 100%;
          }
        }

        .opportunity-card {
          position: relative;
          isolation: isolate;
        }

        .opportunity-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 0.5rem;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .opportunity-card:hover::before {
          opacity: 1;
        }

        .confetti-particle {
          position: absolute;
          font-size: 1.5rem;
          pointer-events: none;
          animation: float-away 1s ease-out forwards;
        }

        @keyframes float-away {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
