import { AuditReport } from './types';

export const demoAuditReports: Record<string, AuditReport> = {
  'software-developer': {
    id: 'demo-software-developer',
    workProfile: {
      role: 'Full-Stack Software Developer',
      responsibilities: [
        'Building new features for SaaS products with React and Node.js',
        'Code reviews and maintaining code quality',
        'Debugging complex issues across the stack',
        'Managing dependencies and third-party integrations'
      ],
      timeAllocation: 'Feature development (50%), Debugging (25%), Code reviews (15%), Meetings (10%)'
    },
    opportunities: {
      quickWins: [
        {
          task: 'Code review assistance',
          aiSolution: 'Use AI code reviewers to catch bugs, suggest improvements, and explain complex code',
          impact: 'high',
          description: 'AI can review pull requests in seconds, catching common issues and suggesting best practices before human review'
        },
        {
          task: 'Debug assistance',
          aiSolution: 'Get AI help analyzing error logs, stack traces, and suggesting root causes',
          impact: 'high',
          description: 'Instead of manually tracking bugs through dependencies, AI can analyze logs and suggest likely causes'
        },
        {
          task: 'Documentation generation',
          aiSolution: 'Auto-generate code documentation, README files, and API docs from your code',
          impact: 'medium',
          description: 'Save hours on documentation by having AI generate clear, comprehensive docs from your codebase'
        }
      ],
      mediumTerm: [
        {
          task: 'Test generation',
          aiSolution: 'Generate unit tests, integration tests, and edge cases automatically',
          impact: 'high',
          description: 'AI can analyze your code and generate comprehensive test suites, improving coverage and reducing bugs'
        },
        {
          task: 'Code refactoring',
          aiSolution: 'Get AI suggestions for refactoring legacy code and improving architecture',
          impact: 'medium',
          description: 'Transform messy codebases with AI-guided refactoring suggestions and pattern recognition'
        },
        {
          task: 'API integration',
          aiSolution: 'Have AI generate integration code and handle boilerplate for third-party APIs',
          impact: 'medium',
          description: 'Speed up integrations by having AI generate the initial implementation from API docs'
        }
      ],
      transformative: [
        {
          task: 'Natural language to code',
          aiSolution: 'Describe features in plain English and have AI generate working implementations',
          impact: 'high',
          description: 'Accelerate development by describing what you want and letting AI handle the implementation details'
        },
        {
          task: 'Intelligent code completion',
          aiSolution: 'Context-aware AI that suggests entire functions and components as you type',
          impact: 'high',
          description: 'Code faster with AI that understands your codebase and suggests relevant implementations'
        },
        {
          task: 'Automated monitoring & alerts',
          aiSolution: 'AI-powered systems that predict and prevent issues before they impact users',
          impact: 'high',
          description: 'Move from reactive debugging to proactive issue prevention with AI monitoring'
        }
      ]
    },
    learningPath: {
      level: 'intermediate',
      skills: [
        'Prompt engineering for code generation',
        'AI-assisted debugging techniques',
        'Code review with AI tools',
        'Test generation strategies',
        'Understanding AI code suggestions'
      ],
      resources: [
        {
          title: 'GitHub Copilot for Developers',
          type: 'course',
          url: 'https://github.com/features/copilot',
          duration: '2 hours'
        },
        {
          title: 'Effective Prompt Engineering for Code',
          type: 'tutorial',
          duration: '1 hour'
        },
        {
          title: 'Claude for Software Development',
          type: 'documentation',
          url: 'https://docs.anthropic.com',
          duration: '30 mins'
        },
        {
          title: 'AI-Powered Testing Workshop',
          type: 'practice',
          duration: '3 hours'
        }
      ],
      timeEstimate: '2-3 weeks for basics, 2-3 months to master'
    },
    tools: {
      recommended: [
        {
          name: 'GitHub Copilot',
          category: 'Code Generation',
          description: 'AI pair programmer that suggests code as you type',
          useCases: [
            'Writing boilerplate code',
            'Generating function implementations',
            'Creating test cases'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Claude',
          category: 'General Purpose AI',
          description: 'Advanced AI for code review, debugging, and architecture discussions',
          useCases: [
            'Code review and explanation',
            'Debugging complex issues',
            'Architecture planning'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Cursor',
          category: 'AI IDE',
          description: 'IDE with built-in AI that understands your entire codebase',
          useCases: [
            'Codebase-aware suggestions',
            'Multi-file refactoring',
            'Natural language code editing'
          ],
          difficulty: 'moderate'
        }
      ],
      workflows: [
        {
          title: 'AI-Assisted Feature Development',
          steps: [
            'Describe the feature requirements to AI',
            'Review and refine the suggested architecture',
            'Have AI generate the initial implementation',
            'Use AI to generate comprehensive tests',
            'AI-assisted code review before merging'
          ],
          tools: ['Claude', 'GitHub Copilot', 'Cursor'],
          outcome: '3-5x faster feature delivery with better test coverage'
        },
        {
          title: 'Intelligent Debugging Workflow',
          steps: [
            'Copy error logs and stack traces to AI',
            'Get AI analysis of likely root causes',
            'Have AI suggest debugging strategies',
            'Use AI to explain complex code paths',
            'Generate tests to prevent regression'
          ],
          tools: ['Claude', 'GitHub Copilot'],
          outcome: 'Resolve bugs 50-70% faster with better understanding'
        }
      ]
    },
    futureVision: {
      narrative: 'Imagine starting your day by describing a new feature in plain English. Your AI assistant understands your codebase intimately and generates a solid first draft - complete with tests and documentation. What used to take days now takes hours. When bugs appear, instead of spending hours tracking down issues through complex dependencies, your AI analyzes logs, pinpoints the root cause, and even suggests the fix. Code reviews that once took 30 minutes now take 5, as AI catches the obvious issues and explains the subtle ones. You spend less time on repetitive tasks and more time on the creative, strategic work that really moves your product forward. Your code quality improves because AI helps you follow best practices consistently. You ship faster, with fewer bugs, and have time to learn new technologies and mentor your team.',
      timeSavings: '15-20 hours per week',
      improvements: [
        'Reduce debugging time by 50-70%',
        'Ship features 3-5x faster',
        'Improve code quality with consistent reviews',
        'Better test coverage with auto-generated tests',
        'More time for strategic architecture work'
      ]
    },
    actionPlan: {
      immediate: [
        'Sign up for GitHub Copilot or Cursor (free trials available)',
        'Start using Claude for code review on your next pull request',
        'Practice prompt engineering with a simple coding task'
      ],
      thirtyDay: [
        'Use AI for every code review and debugging session',
        'Experiment with AI-generated tests for new features',
        'Build a workflow for AI-assisted feature development',
        'Share successful AI workflows with your team'
      ],
      ninetyDay: [
        'Integrate AI tools into your team\'s development process',
        'Measure and optimize your time savings',
        'Mentor team members on effective AI usage',
        'Explore advanced AI features like codebase analysis'
      ]
    },
    generatedAt: new Date('2024-01-15')
  },

  'marketing-manager': {
    id: 'demo-marketing-manager',
    workProfile: {
      role: 'B2B SaaS Marketing Manager',
      responsibilities: [
        'Content creation (blog posts, social media, email newsletters)',
        'Social media management across multiple platforms',
        'Email campaign creation and management',
        'SEO optimization and content strategy',
        'Analytics and reporting across multiple platforms'
      ],
      timeAllocation: 'Content creation (60%), Campaign management (20%), Analytics (15%), Strategy (5%)'
    },
    opportunities: {
      quickWins: [
        {
          task: 'Content ideation and research',
          aiSolution: 'Use AI to generate content ideas, outlines, and do initial research',
          impact: 'high',
          description: 'AI can analyze trends, competitor content, and your audience to suggest relevant topics and create detailed outlines'
        },
        {
          task: 'Content repurposing',
          aiSolution: 'Transform one piece of content into multiple formats automatically',
          impact: 'high',
          description: 'Turn a blog post into social posts, email content, and video scripts in minutes instead of hours'
        },
        {
          task: 'Email subject line optimization',
          aiSolution: 'Generate and A/B test multiple subject line variations instantly',
          impact: 'medium',
          description: 'AI can create dozens of subject line options optimized for open rates based on your audience'
        }
      ],
      mediumTerm: [
        {
          task: 'SEO content optimization',
          aiSolution: 'Get AI recommendations for keywords, structure, and content improvements',
          impact: 'high',
          description: 'Optimize content for search engines while maintaining quality and readability'
        },
        {
          task: 'Social media scheduling',
          aiSolution: 'AI-powered tools that suggest optimal posting times and content variations',
          impact: 'medium',
          description: 'Maximize reach and engagement with AI-optimized scheduling and content suggestions'
        },
        {
          task: 'Analytics reporting',
          aiSolution: 'Automated report generation with AI-powered insights and recommendations',
          impact: 'high',
          description: 'Get comprehensive reports with actionable insights instead of manually compiling data'
        }
      ],
      transformative: [
        {
          task: 'Personalized content at scale',
          aiSolution: 'Generate personalized content variations for different audience segments',
          impact: 'high',
          description: 'Create targeted content for each persona without multiplying your workload'
        },
        {
          task: 'Predictive campaign optimization',
          aiSolution: 'AI that predicts campaign performance and suggests improvements before launch',
          impact: 'high',
          description: 'Improve ROI by getting AI predictions and optimization suggestions early'
        },
        {
          task: 'Automated competitive analysis',
          aiSolution: 'Continuous AI monitoring of competitor content and strategies',
          impact: 'medium',
          description: 'Stay ahead of competitors with automated tracking and strategic insights'
        }
      ]
    },
    learningPath: {
      level: 'beginner',
      skills: [
        'Prompt engineering for content creation',
        'AI-assisted content strategy',
        'Using AI for market research',
        'Automating content workflows',
        'AI analytics interpretation'
      ],
      resources: [
        {
          title: 'AI for Content Marketers',
          type: 'course',
          duration: '3 hours'
        },
        {
          title: 'ChatGPT for Marketing',
          type: 'tutorial',
          duration: '1.5 hours'
        },
        {
          title: 'Claude for Content Creation',
          type: 'documentation',
          url: 'https://docs.anthropic.com',
          duration: '45 mins'
        },
        {
          title: 'Content Repurposing with AI',
          type: 'practice',
          duration: '2 hours'
        }
      ],
      timeEstimate: '1-2 weeks for basics, 4-6 weeks to become proficient'
    },
    tools: {
      recommended: [
        {
          name: 'Claude',
          category: 'Content Creation',
          description: 'Advanced AI for long-form content, strategy, and analysis',
          useCases: [
            'Blog post writing',
            'Content strategy',
            'Competitor analysis'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Jasper',
          category: 'Marketing Copy',
          description: 'AI specifically trained for marketing content',
          useCases: [
            'Ad copy',
            'Email campaigns',
            'Social media posts'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Surfer SEO',
          category: 'SEO Optimization',
          description: 'AI-powered SEO tool for content optimization',
          useCases: [
            'Keyword research',
            'Content optimization',
            'SERP analysis'
          ],
          difficulty: 'moderate'
        }
      ],
      workflows: [
        {
          title: 'One-to-Many Content Creation',
          steps: [
            'Create one comprehensive blog post with AI assistance',
            'Use AI to extract key points and quotes',
            'Generate 10+ social media posts from the content',
            'Create email newsletter content',
            'Generate video script outline'
          ],
          tools: ['Claude', 'Jasper'],
          outcome: '10x content output from single piece'
        },
        {
          title: 'AI-Powered Campaign Creation',
          steps: [
            'Define campaign goals and target audience',
            'Use AI to generate campaign concepts and messaging',
            'Create content variations for A/B testing',
            'Generate supporting content across channels',
            'Set up AI-powered analytics tracking'
          ],
          tools: ['Claude', 'Jasper', 'Analytics platforms'],
          outcome: 'Launch campaigns 5x faster with better targeting'
        }
      ]
    },
    futureVision: {
      narrative: 'Picture this: You wake up to find AI has already compiled your weekly analytics report, highlighting key trends and suggesting content topics based on what\'s resonating with your audience. You spend 30 minutes reviewing the insights and approving AI-generated content outlines. By mid-morning, you\'ve transformed one great blog post into a full week of social content, three email variations, and a video script - work that used to take all day. Your afternoon is free for strategy, not stuck pulling data from five different platforms. When you launch campaigns, AI predicts their performance and suggests optimizations before you spend a dollar. You\'re creating more content, with better results, and actually have time to think strategically about your marketing instead of drowning in execution.',
      timeSavings: '20-25 hours per week',
      improvements: [
        'Create 10x more content in the same time',
        'Improve campaign ROI by 30-50%',
        'Reduce time on reports from hours to minutes',
        'Better SEO performance with optimized content',
        'More time for strategic marketing work'
      ]
    },
    actionPlan: {
      immediate: [
        'Start using Claude or ChatGPT for content ideation today',
        'Repurpose your next blog post into 10 social posts with AI',
        'Try AI-generated email subject lines for your next campaign'
      ],
      thirtyDay: [
        'Build a content repurposing workflow using AI',
        'Experiment with AI for all content creation tasks',
        'Set up AI-assisted analytics reporting',
        'Create a library of effective prompts'
      ],
      ninetyDay: [
        'Implement AI tools across your entire content workflow',
        'Train team members on AI content creation',
        'Measure and showcase ROI improvements',
        'Explore advanced AI features like personalization'
      ]
    },
    generatedAt: new Date('2024-01-15')
  },

  'customer-support': {
    id: 'demo-customer-support',
    workProfile: {
      role: 'Customer Support Lead',
      responsibilities: [
        'Managing team of 8 support agents',
        'Handling complex escalations',
        'Training team members',
        'Quality assurance and ticket review',
        'Knowledge base management and documentation'
      ],
      timeAllocation: 'Escalations (40%), Training (25%), Quality review (20%), Documentation (15%)'
    },
    opportunities: {
      quickWins: [
        {
          task: 'Response drafting',
          aiSolution: 'AI generates initial response drafts for common issues',
          impact: 'high',
          description: 'Agents review and personalize AI-generated responses instead of writing from scratch'
        },
        {
          task: 'Knowledge base search',
          aiSolution: 'AI-powered semantic search finds relevant articles instantly',
          impact: 'high',
          description: 'Find the right answer in seconds instead of manually searching through documentation'
        },
        {
          task: 'Ticket categorization',
          aiSolution: 'Automatically categorize and prioritize incoming tickets',
          impact: 'medium',
          description: 'AI routes tickets to the right team members and identifies urgent issues automatically'
        }
      ],
      mediumTerm: [
        {
          task: 'Agent assistance',
          aiSolution: 'Real-time AI suggestions as agents type responses',
          impact: 'high',
          description: 'AI analyzes the ticket and suggests relevant solutions and resources in real-time'
        },
        {
          task: 'Quality consistency',
          aiSolution: 'AI reviews responses for tone, completeness, and accuracy before sending',
          impact: 'high',
          description: 'Ensure consistent, high-quality responses across all team members'
        },
        {
          task: 'Training automation',
          aiSolution: 'AI-powered training that adapts to each agent\'s learning pace',
          impact: 'medium',
          description: 'New agents get personalized training that focuses on their knowledge gaps'
        }
      ],
      transformative: [
        {
          task: 'Predictive support',
          aiSolution: 'AI predicts issues before customers report them',
          impact: 'high',
          description: 'Proactively reach out to customers who might be experiencing issues'
        },
        {
          task: 'Self-service optimization',
          aiSolution: 'AI chatbots handle common questions, escalate complex issues',
          impact: 'high',
          description: 'Reduce ticket volume by 40-60% while improving customer satisfaction'
        },
        {
          task: 'Automated knowledge updates',
          aiSolution: 'AI monitors tickets and suggests knowledge base updates automatically',
          impact: 'medium',
          description: 'Keep documentation current without manual review of every ticket'
        }
      ]
    },
    learningPath: {
      level: 'beginner',
      skills: [
        'AI-assisted response writing',
        'Training AI for support use cases',
        'Quality assurance with AI',
        'Knowledge base optimization',
        'Chatbot management and improvement'
      ],
      resources: [
        {
          title: 'AI for Customer Support Teams',
          type: 'course',
          duration: '2 hours'
        },
        {
          title: 'Building Effective Support Chatbots',
          type: 'tutorial',
          duration: '1.5 hours'
        },
        {
          title: 'Claude for Customer Support',
          type: 'documentation',
          url: 'https://docs.anthropic.com',
          duration: '30 mins'
        },
        {
          title: 'AI Response Quality Workshop',
          type: 'practice',
          duration: '2 hours'
        }
      ],
      timeEstimate: '1-2 weeks for basics, 4-6 weeks for team implementation'
    },
    tools: {
      recommended: [
        {
          name: 'Intercom',
          category: 'Support Platform',
          description: 'Support platform with built-in AI features',
          useCases: [
            'AI chatbots',
            'Response suggestions',
            'Ticket routing'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Claude',
          category: 'AI Assistant',
          description: 'Advanced AI for complex support queries and training',
          useCases: [
            'Drafting complex responses',
            'Analyzing customer issues',
            'Training content creation'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Zendesk Answer Bot',
          category: 'Automated Support',
          description: 'AI that suggests relevant articles to customers',
          useCases: [
            'Self-service support',
            'Article recommendations',
            'Deflecting common tickets'
          ],
          difficulty: 'moderate'
        }
      ],
      workflows: [
        {
          title: 'AI-Assisted Ticket Response',
          steps: [
            'Agent receives ticket with AI-generated context',
            'AI suggests relevant knowledge base articles',
            'AI drafts initial response based on similar tickets',
            'Agent personalizes and sends response',
            'AI logs the interaction for future learning'
          ],
          tools: ['Intercom', 'Claude', 'Zendesk'],
          outcome: 'Respond 2-3x faster with consistent quality'
        },
        {
          title: 'Proactive Support Workflow',
          steps: [
            'AI monitors user behavior and product usage',
            'Identifies customers likely to encounter issues',
            'Generates personalized help content',
            'Automatically reaches out with solutions',
            'Routes complex cases to human agents'
          ],
          tools: ['Intercom', 'Claude'],
          outcome: 'Reduce incoming tickets by 40% while improving satisfaction'
        }
      ]
    },
    futureVision: {
      narrative: 'Imagine a typical morning: Instead of being overwhelmed by escalations, you arrive to find AI has already triaged the queue, flagged urgent issues, and drafted responses for straightforward cases. Your agents are empowered with AI assistants that suggest solutions as they type, pulling from your entire knowledge base instantly. New team members are productive in days, not months, because AI provides real-time guidance and learns their specific knowledge gaps. The repetitive questions that used to consume 60% of your time? AI handles them completely, with customers getting instant, accurate answers 24/7. You spend your days on strategic improvements - analyzing patterns AI identified, coaching your team on complex cases, and actually fixing root causes instead of treating symptoms. Your team is happier because they\'re solving interesting problems instead of answering the same questions repeatedly.',
      timeSavings: '25-30 hours per week across team',
      improvements: [
        'Reduce repetitive escalations by 70%',
        'New agents productive in 1 week vs 3 months',
        'Improve first contact resolution by 40%',
        'Handle 2x ticket volume with same team size',
        'More time for strategic improvements'
      ]
    },
    actionPlan: {
      immediate: [
        'Start using Claude to draft responses for complex tickets',
        'Set up AI-powered knowledge base search',
        'Test AI response suggestions with one team member'
      ],
      thirtyDay: [
        'Roll out AI assistance to all team members',
        'Implement AI-powered ticket categorization',
        'Start tracking time savings and quality metrics',
        'Create AI response templates for common issues'
      ],
      ninetyDay: [
        'Deploy AI chatbot for tier-1 support',
        'Implement proactive support workflows',
        'Train the entire team on advanced AI features',
        'Optimize processes based on AI insights'
      ]
    },
    generatedAt: new Date('2024-01-15')
  },

  'sales-rep': {
    id: 'demo-sales-rep',
    workProfile: {
      role: 'B2B Enterprise Sales Representative',
      responsibilities: [
        'Cold outreach and prospecting',
        'Lead qualification and discovery calls',
        'Product demonstrations and presentations',
        'Following up with opportunities',
        'CRM management and updating'
      ],
      timeAllocation: 'Research & outreach (40%), Demos & calls (35%), Admin & CRM (20%), Strategy (5%)'
    },
    opportunities: {
      quickWins: [
        {
          task: 'Prospect research',
          aiSolution: 'AI analyzes companies and creates detailed prospect profiles automatically',
          impact: 'high',
          description: 'Get comprehensive company analysis, key contacts, pain points, and talking points in minutes'
        },
        {
          task: 'Email personalization',
          aiSolution: 'Generate highly personalized outreach emails at scale',
          impact: 'high',
          description: 'Create custom emails for each prospect that reference specific company details and pain points'
        },
        {
          task: 'CRM data entry',
          aiSolution: 'Automatically log calls, update records, and capture action items',
          impact: 'medium',
          description: 'AI transcribes calls and updates your CRM automatically, saving hours of admin work'
        }
      ],
      mediumTerm: [
        {
          task: 'Demo preparation',
          aiSolution: 'AI creates custom demo scripts based on prospect\'s specific needs',
          impact: 'high',
          description: 'Walk into every demo with a personalized narrative that addresses their exact pain points'
        },
        {
          task: 'Follow-up automation',
          aiSolution: 'AI suggests optimal follow-up timing and content based on engagement',
          impact: 'medium',
          description: 'Never miss a follow-up and always send relevant content at the right time'
        },
        {
          task: 'Objection handling',
          aiSolution: 'Real-time AI coaching during calls with suggested responses',
          impact: 'high',
          description: 'Get instant suggestions for handling objections and moving deals forward'
        }
      ],
      transformative: [
        {
          task: 'Predictive lead scoring',
          aiSolution: 'AI identifies which prospects are most likely to convert',
          impact: 'high',
          description: 'Focus your time on deals most likely to close, improving win rates significantly'
        },
        {
          task: 'Deal intelligence',
          aiSolution: 'AI analyzes deal progression and suggests next best actions',
          impact: 'high',
          description: 'Get data-driven recommendations on how to move each deal forward'
        },
        {
          task: 'Competitive intelligence',
          aiSolution: 'Automated competitive analysis and battlecard creation',
          impact: 'medium',
          description: 'Always know how to position against competitors with real-time intelligence'
        }
      ]
    },
    learningPath: {
      level: 'beginner',
      skills: [
        'AI-powered prospecting and research',
        'Personalization at scale with AI',
        'Using AI for call preparation',
        'AI transcription and CRM automation',
        'Leveraging AI for competitive analysis'
      ],
      resources: [
        {
          title: 'AI for Sales Professionals',
          type: 'course',
          duration: '2.5 hours'
        },
        {
          title: 'Personalized Outreach with AI',
          type: 'tutorial',
          duration: '1 hour'
        },
        {
          title: 'Claude for Sales Research',
          type: 'documentation',
          url: 'https://docs.anthropic.com',
          duration: '30 mins'
        },
        {
          title: 'AI Sales Tools Workshop',
          type: 'practice',
          duration: '2 hours'
        }
      ],
      timeEstimate: '1-2 weeks for basics, 4-6 weeks to optimize workflow'
    },
    tools: {
      recommended: [
        {
          name: 'Claude',
          category: 'Research & Writing',
          description: 'Advanced AI for prospect research and email personalization',
          useCases: [
            'Company analysis',
            'Personalized outreach',
            'Call preparation'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Gong',
          category: 'Sales Intelligence',
          description: 'AI that analyzes sales calls and provides coaching',
          useCases: [
            'Call recording',
            'Deal insights',
            'Performance coaching'
          ],
          difficulty: 'moderate'
        },
        {
          name: 'Apollo.io',
          category: 'Prospecting',
          description: 'AI-powered prospecting and engagement platform',
          useCases: [
            'Lead finding',
            'Email sequences',
            'Data enrichment'
          ],
          difficulty: 'easy'
        }
      ],
      workflows: [
        {
          title: 'AI-Powered Prospecting',
          steps: [
            'Identify target companies using AI filters',
            'AI analyzes each company and creates prospect profiles',
            'Generate personalized outreach messages at scale',
            'AI suggests optimal sending times and follow-ups',
            'Automatically track engagement and update CRM'
          ],
          tools: ['Claude', 'Apollo.io', 'CRM'],
          outcome: 'Reach 5x more prospects with better personalization'
        },
        {
          title: 'AI-Enhanced Sales Call',
          steps: [
            'AI prepares briefing doc with company insights',
            'Review AI-generated talking points and pain points',
            'AI transcribes call in real-time',
            'Get real-time AI suggestions during conversation',
            'AI automatically updates CRM and suggests next steps'
          ],
          tools: ['Claude', 'Gong', 'CRM'],
          outcome: 'Close 30-50% more deals with better preparation'
        }
      ]
    },
    futureVision: {
      narrative: 'Envision your new sales day: You start by reviewing AI-generated prospect briefings for your calls - each one highlighting specific pain points, recent company news, and suggested talking points. Your outreach emails are personalized at scale, referencing specific details about each prospect\'s business that used to take hours to research. During calls, AI whispers suggestions for handling objections and captures every detail automatically - no more frantic note-taking. After calls, your CRM updates itself, and AI suggests the perfect follow-up content based on what resonated. You\'re talking to 3x more qualified prospects, closing deals faster, and spending zero time on admin work. Your pipeline is fuller, your win rate is higher, and you actually enjoy selling again because you\'re focused on relationships, not busy work.',
      timeSavings: '20-25 hours per week',
      improvements: [
        'Reach 5x more prospects without sacrificing quality',
        'Improve response rates by 40-60% with personalization',
        'Increase conversion rates by 30-50%',
        'Reduce admin time from 20% to 5%',
        'More time for high-value relationship building'
      ]
    },
    actionPlan: {
      immediate: [
        'Use Claude to research your next 10 prospects',
        'Generate personalized outreach emails with AI',
        'Try AI transcription on your next sales call'
      ],
      thirtyDay: [
        'Build an AI-powered prospecting workflow',
        'Implement AI for all call preparation',
        'Set up automated CRM updates from calls',
        'Create a library of effective prompts'
      ],
      ninetyDay: [
        'Fully integrate AI into your sales process',
        'Implement predictive lead scoring',
        'Train on advanced AI coaching features',
        'Analyze and optimize based on AI insights'
      ]
    },
    generatedAt: new Date('2024-01-15')
  },

  'product-manager': {
    id: 'demo-product-manager',
    workProfile: {
      role: 'Product Manager',
      responsibilities: [
        'Defining features and product roadmap',
        'Working with design and engineering teams',
        'Analyzing user data and feedback',
        'Gathering customer feedback',
        'Writing specs and documentation'
      ],
      timeAllocation: 'Meetings & coordination (40%), Data analysis (25%), Documentation (20%), Strategy (15%)'
    },
    opportunities: {
      quickWins: [
        {
          task: 'User feedback analysis',
          aiSolution: 'AI analyzes thousands of feedback entries and identifies key themes',
          impact: 'high',
          description: 'Get instant insights from support tickets, reviews, and surveys that would take days to analyze manually'
        },
        {
          task: 'Spec writing',
          aiSolution: 'Generate comprehensive feature specs from bullet points',
          impact: 'high',
          description: 'Turn your rough notes into detailed, well-structured specs in minutes'
        },
        {
          task: 'Meeting summaries',
          aiSolution: 'Automatically generate action items and summaries from meetings',
          impact: 'medium',
          description: 'AI transcribes meetings and creates organized summaries with clear action items'
        }
      ],
      mediumTerm: [
        {
          task: 'Data pattern recognition',
          aiSolution: 'AI identifies trends and patterns in user behavior data',
          impact: 'high',
          description: 'Discover insights in your analytics that would take hours of manual exploration'
        },
        {
          task: 'Competitive analysis',
          aiSolution: 'Automated tracking and analysis of competitor features',
          impact: 'medium',
          description: 'Stay on top of the competitive landscape without constant manual research'
        },
        {
          task: 'Feature prioritization',
          aiSolution: 'AI helps score and rank features based on multiple criteria',
          impact: 'high',
          description: 'Make data-driven prioritization decisions with AI-powered scoring frameworks'
        }
      ],
      transformative: [
        {
          task: 'Predictive analytics',
          aiSolution: 'AI predicts feature impact and user adoption before building',
          impact: 'high',
          description: 'Reduce risk by getting AI predictions of feature success based on historical data'
        },
        {
          task: 'Automated research',
          aiSolution: 'AI conducts continuous user research and market analysis',
          impact: 'high',
          description: 'Get constant stream of insights without dedicating hours to research'
        },
        {
          task: 'Smart roadmap planning',
          aiSolution: 'AI suggests optimal feature sequencing based on dependencies and impact',
          impact: 'medium',
          description: 'Build better roadmaps with AI recommendations on feature ordering and timing'
        }
      ]
    },
    learningPath: {
      level: 'intermediate',
      skills: [
        'AI-powered data analysis',
        'Using AI for user research',
        'Automated documentation',
        'AI for product strategy',
        'Predictive analytics interpretation'
      ],
      resources: [
        {
          title: 'AI for Product Managers',
          type: 'course',
          duration: '3 hours'
        },
        {
          title: 'Data Analysis with AI',
          type: 'tutorial',
          duration: '2 hours'
        },
        {
          title: 'Claude for Product Work',
          type: 'documentation',
          url: 'https://docs.anthropic.com',
          duration: '45 mins'
        },
        {
          title: 'AI-Powered Research Workshop',
          type: 'practice',
          duration: '2.5 hours'
        }
      ],
      timeEstimate: '2-3 weeks for basics, 6-8 weeks to master'
    },
    tools: {
      recommended: [
        {
          name: 'Claude',
          category: 'Analysis & Writing',
          description: 'Advanced AI for data analysis, spec writing, and strategy',
          useCases: [
            'Feature spec writing',
            'User feedback analysis',
            'Strategic planning'
          ],
          difficulty: 'easy'
        },
        {
          name: 'Amplitude',
          category: 'Product Analytics',
          description: 'Analytics platform with AI-powered insights',
          useCases: [
            'User behavior analysis',
            'Feature adoption tracking',
            'Automated insights'
          ],
          difficulty: 'moderate'
        },
        {
          name: 'Productboard',
          category: 'Product Management',
          description: 'PM platform with AI features for prioritization',
          useCases: [
            'Feedback management',
            'Feature prioritization',
            'Roadmap planning'
          ],
          difficulty: 'moderate'
        }
      ],
      workflows: [
        {
          title: 'AI-Powered Feature Development',
          steps: [
            'AI analyzes user feedback to identify feature needs',
            'Generate initial feature spec with AI',
            'AI predicts impact and creates success metrics',
            'Automatically create user stories and acceptance criteria',
            'AI monitors post-launch and suggests improvements'
          ],
          tools: ['Claude', 'Productboard', 'Amplitude'],
          outcome: 'Ship features 3x faster with better validation'
        },
        {
          title: 'Data-Driven Decision Making',
          steps: [
            'AI analyzes usage data and identifies patterns',
            'Get AI-generated insights and recommendations',
            'AI creates presentation-ready summaries',
            'Validate hypotheses with AI-powered A/B test analysis',
            'AI monitors impact and suggests next steps'
          ],
          tools: ['Claude', 'Amplitude'],
          outcome: 'Make faster, better-informed decisions with confidence'
        }
      ]
    },
    futureVision: {
      narrative: 'Picture your ideal PM day: You arrive to find AI has already analyzed last night\'s user feedback, support tickets, and usage data - highlighting three critical insights you need to act on. Instead of spending hours writing specs, you outline your thoughts and AI generates comprehensive documentation complete with user stories and acceptance criteria. Your afternoon meeting prep takes 10 minutes instead of an hour because AI has created summaries of all relevant data and research. When stakeholders ask tough questions about prioritization, you have AI-generated impact analyses at your fingertips. You\'re spending 80% of your time on strategy, user research, and team collaboration instead of documentation and data wrangling. You ship more features, with better validation, and actually have time to think deeply about product direction.',
      timeSavings: '15-20 hours per week',
      improvements: [
        'Reduce documentation time by 70%',
        'Analyze 10x more user feedback',
        'Make faster, data-driven decisions',
        'Ship features with better validation',
        'More time for strategic product thinking'
      ]
    },
    actionPlan: {
      immediate: [
        'Use Claude to analyze your latest user feedback',
        'Try AI-generated specs for your next feature',
        'Set up AI meeting transcription and summaries'
      ],
      thirtyDay: [
        'Build AI workflows for all documentation tasks',
        'Implement AI-powered feedback analysis',
        'Use AI for every prioritization decision',
        'Create prompt library for common PM tasks'
      ],
      ninetyDay: [
        'Integrate AI into entire product workflow',
        'Implement predictive analytics for features',
        'Train team on AI-powered product processes',
        'Measure and optimize time savings'
      ]
    },
    generatedAt: new Date('2024-01-15')
  }
};

export function getDemoAuditReport(demoId: string): AuditReport | undefined {
  return demoAuditReports[demoId];
}
