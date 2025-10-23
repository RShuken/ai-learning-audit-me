export interface DemoMessage {
  role: 'user' | 'assistant';
  content: string;
  delay: number; // milliseconds before showing this message
}

export interface DemoConversation {
  id: string;
  title: string;
  description: string;
  icon: string;
  messages: DemoMessage[];
}

export const demoConversations: DemoConversation[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    description: 'Full-stack developer working on SaaS products',
    icon: '💻',
    messages: [
      {
        role: 'assistant',
        content: "Hey there! 👋 I'm Scout, and I'm excited to help you discover some awesome AI opportunities for your work! To get started, what do you do for work? I'd love to hear about your role or current project!",
        delay: 1000
      },
      {
        role: 'user',
        content: "I'm a software developer working on web applications",
        delay: 2000
      },
      {
        role: 'assistant',
        content: "That's awesome! Web development is such a dynamic field right now 🚀 What kind of web applications do you mainly work on? Are you more on the frontend, backend, or doing full-stack development?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'I do full-stack development, mostly building SaaS products with React and Node.js',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Nice tech stack! SaaS products are so interesting because there's always so much to build and iterate on. What takes up most of your time day-to-day? Is it building new features, fixing bugs, dealing with infrastructure, or something else entirely?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Mostly building new features, but I also spend a lot of time on code reviews and debugging issues',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Ah, the classic developer juggling act! Code reviews and debugging can really eat into your feature development time. When you're debugging issues, what's typically the most frustrating part? Is it tracking down where the problem is happening, or reproducing the issue, or something else that slows you down?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Tracking down the root cause is the hardest part, especially in complex codebases with lots of dependencies',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Oh man, I totally get that! Nothing quite like following a bug through a maze of dependencies and third-party libraries 😅 What's your current process for tracking down these tricky bugs? Do you have good logging and monitoring in place, or are you often doing a lot of manual detective work?",
        delay: 2000
      },
      {
        role: 'user',
        content: "We have basic logging but it's often not detailed enough. I end up adding console logs and using the debugger a lot",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Classic developer debugging! The good old console.log approach never gets old, but it definitely adds time to the process. What are your main goals right now? Are you looking to ship features faster, improve code quality, reduce bugs in production, or maybe something else?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'All of the above really - ship faster while maintaining quality and reducing bugs. I also want to have more time for strategic work instead of repetitive tasks',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Perfect! That's exactly the sweet spot where AI can make a huge difference - handling those repetitive tasks so you can focus on the bigger picture stuff that really moves the needle. Thanks! I've got a great picture of what you do. Give me a moment to put together your personalized AI Learning Audit! ✨",
        delay: 2000
      }
    ]
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    description: 'Managing content, campaigns, and social media',
    icon: '📱',
    messages: [
      {
        role: 'assistant',
        content: "Hey there! 👋 I'm Scout, and I'm excited to help you discover some awesome AI opportunities for your work! To get started, what do you do for work? I'd love to hear about your role or current project!",
        delay: 1000
      },
      {
        role: 'user',
        content: "I'm a marketing manager for a B2B SaaS company",
        delay: 2000
      },
      {
        role: 'assistant',
        content: "Nice! B2B SaaS marketing is so dynamic with all the channels and touchpoints you need to manage. What are your main responsibilities? Are you focused more on content, campaigns, analytics, or a mix of everything?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'I handle content creation, social media management, email campaigns, and some SEO work. Pretty much everything marketing-related for our product',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Wow, you're juggling a lot! That's quite the full plate. What takes up most of your time each week? Is it content creation, managing campaigns, or maybe something else like reporting and analytics?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Content creation is the biggest time sink - writing blog posts, creating social media content, email newsletters. I probably spend 60% of my time on content',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "That's a huge chunk of your week! When it comes to content creation, what's the most challenging or time-consuming part? Is it coming up with ideas, doing the research, the actual writing, or editing and formatting?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Coming up with fresh ideas and doing research takes forever. Also repurposing content across different channels - turning a blog post into social posts, emails, etc.',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Ah yes, the content repurposing puzzle! It's such important work but can feel really repetitive. What about your analytics and reporting? Do you have good visibility into what's working, or is that another time-consuming task?",
        delay: 2000
      },
      {
        role: 'user',
        content: "I track metrics in multiple platforms - Google Analytics, LinkedIn, email platform, etc. It's scattered and I spend hours pulling reports together each month",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Oof, the scattered data struggle is real! What are your biggest goals right now? Are you trying to produce more content, improve content quality, get better insights from your data, or something else?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'I want to create more high-quality content faster, get better ROI from our campaigns, and spend less time on manual repetitive tasks',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Perfect! AI can be a game-changer for exactly those things - automating the repetitive stuff and giving you superpowers for content creation and analysis. Thanks! I've got a great picture of what you do. Give me a moment to put together your personalized AI Learning Audit! ✨",
        delay: 2000
      }
    ]
  },
  {
    id: 'customer-support',
    title: 'Customer Support Lead',
    description: 'Managing support team and customer inquiries',
    icon: '🎧',
    messages: [
      {
        role: 'assistant',
        content: "Hey there! 👋 I'm Scout, and I'm excited to help you discover some awesome AI opportunities for your work! To get started, what do you do for work? I'd love to hear about your role or current project!",
        delay: 1000
      },
      {
        role: 'user',
        content: "I'm a customer support lead for a tech company. I manage a team of 8 support agents",
        delay: 2000
      },
      {
        role: 'assistant',
        content: "Great! Customer support is so crucial for keeping customers happy and the business running smoothly. What are your main day-to-day responsibilities? Are you mostly handling escalations, managing the team, or still jumping into tickets yourself?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'A bit of everything - I handle complex escalations, train the team, review tickets for quality, and manage our knowledge base',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "That's quite the mix! What takes up most of your time? Is it the escalations, the training and team management, or something else like documentation and processes?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Escalations take up probably 40% of my time, and a lot of them are questions we answer repeatedly. Also spend a ton of time training new agents on the same issues',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Ah, the repetitive question cycle - that can be so draining! When you're handling these common escalations, do you have good resources for your team to reference, or is a lot of knowledge stuck in people's heads?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'We have a knowledge base but it gets out of date quickly. Agents often ping me directly instead of searching because finding the right article is hard',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Classic knowledge management challenge! What about response quality and consistency - is that something you worry about, especially with new team members or during busy periods?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Definitely. New agents take months to get up to speed, and response quality varies a lot. I spend hours reviewing tickets to catch issues',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "That's a lot of quality control work! What are your main goals right now? Faster response times, better first-contact resolution, reducing the training burden, or something else?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'All of those, but mainly I want to reduce repetitive escalations, get new agents productive faster, and have more time for strategic improvements',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Perfect! AI has some amazing tools for exactly those challenges - automating repetitive responses, intelligent knowledge management, and agent assistance. Thanks! I've got a great picture of what you do. Give me a moment to put together your personalized AI Learning Audit! ✨",
        delay: 2000
      }
    ]
  },
  {
    id: 'sales-rep',
    title: 'Sales Representative',
    description: 'B2B sales and account management',
    icon: '💼',
    messages: [
      {
        role: 'assistant',
        content: "Hey there! 👋 I'm Scout, and I'm excited to help you discover some awesome AI opportunities for your work! To get started, what do you do for work? I'd love to hear about your role or current project!",
        delay: 1000
      },
      {
        role: 'user',
        content: "I'm a sales representative focusing on B2B enterprise software sales",
        delay: 2000
      },
      {
        role: 'assistant',
        content: "Enterprise sales! That's exciting stuff - complex deals with lots of stakeholders. What does your sales process typically look like? Are you doing a lot of prospecting, demos, or managing existing accounts?",
        delay: 2000
      },
      {
        role: 'user',
        content: 'Mix of all three - cold outreach to find leads, qualifying prospects, running demos, and following up with existing opportunities',
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Classic enterprise sales cycle! What takes up most of your time each week? Is it the prospecting and outreach, the actual sales conversations and demos, or the administrative stuff?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Honestly, I spend way too much time on research - finding the right prospects, researching companies, personalizing outreach. Then there's all the CRM updates and follow-ups",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "The research and admin grind is real! When you're doing outreach, what's your biggest challenge? Is it finding the right contacts, crafting compelling messages, or getting responses at all?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Response rates are low because everyone gets generic cold emails. I know personalization works but it takes forever to research and write custom messages for each prospect",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "The personalization paradox - you know it works but there aren't enough hours in the day! What about your demos and sales conversations? Do you feel like you're well-prepared with the right insights about each prospect's needs?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Sometimes yes, sometimes no. I try to research before calls but often don't have time. Would love to walk into every conversation knowing exactly what pain points to focus on",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "That would be a game-changer! What are your main goals right now? More qualified leads, higher conversion rates, closing deals faster, or maybe all of the above?",
        delay: 2000
      },
      {
        role: 'user',
        content: "I want to reach more prospects without sacrificing quality, improve my conversion rates, and spend less time on admin work so I can actually sell",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Perfect! AI can seriously transform how you prospect, personalize, and manage your pipeline - freeing you up to focus on the high-value relationship building. Thanks! I've got a great picture of what you do. Give me a moment to put together your personalized AI Learning Audit! ✨",
        delay: 2000
      }
    ]
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    description: 'Managing product roadmap and features',
    icon: '🎯',
    messages: [
      {
        role: 'assistant',
        content: "Hey there! 👋 I'm Scout, and I'm excited to help you discover some awesome AI opportunities for your work! To get started, what do you do for work? I'd love to hear about your role or current project!",
        delay: 1000
      },
      {
        role: 'user',
        content: "I'm a product manager for a mobile app with about 50,000 active users",
        delay: 2000
      },
      {
        role: 'assistant',
        content: "Nice! Product management is such a multifaceted role. What are your main responsibilities? Are you focused more on strategy and roadmap, working with engineering, analyzing data, or talking to customers?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Pretty much all of that - defining features, working with design and engineering, analyzing user data, and gathering customer feedback",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "The classic PM balancing act! What takes up most of your time each week? Is it meetings and coordination, writing specs and documentation, or data analysis and decision making?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Tons of meetings - syncing with engineering, design reviews, stakeholder updates. Also spend hours analyzing user behavior data trying to understand what features to build next",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Meetings and data analysis - the PM's daily grind! When you're analyzing user data, what's the most challenging part? Is it getting the data you need, making sense of it, or turning insights into action?",
        delay: 2000
      },
      {
        role: 'user',
        content: "Making sense of it all. We have tons of data from analytics, user feedback, support tickets, but it's hard to spot patterns and prioritize what matters most",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "The data overload problem! What about your feature specs and documentation? Do you feel like you're spending the right amount of time on that, or does it take longer than you'd like?",
        delay: 2000
      },
      {
        role: 'user',
        content: "It takes forever. Writing detailed specs, creating mockups, documenting edge cases - I probably spend 10-15 hours per feature just on documentation",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "That's a huge time investment! What are your main goals right now? Shipping features faster, making better prioritization decisions, improving team collaboration, or something else?",
        delay: 2000
      },
      {
        role: 'user',
        content: "I want to make more data-driven decisions quickly, spend less time on documentation, and have more time for strategic thinking about product direction",
        delay: 2500
      },
      {
        role: 'assistant',
        content: "Perfect! AI can be incredibly powerful for PMs - from analyzing user data to generating documentation to helping with strategic decisions. Thanks! I've got a great picture of what you do. Give me a moment to put together your personalized AI Learning Audit! ✨",
        delay: 2000
      }
    ]
  }
];

export function getDemoConversation(id: string): DemoConversation | undefined {
  return demoConversations.find(conv => conv.id === id);
}
