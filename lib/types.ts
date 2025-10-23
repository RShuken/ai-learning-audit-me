export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ConversationState {
  messages: Message[];
  isComplete: boolean;
  questionCount: number;
}

export interface AuditReport {
  id: string;
  workProfile: {
    role: string;
    responsibilities: string[];
    timeAllocation: string;
  };
  opportunities: {
    quickWins: OpportunityItem[];
    mediumTerm: OpportunityItem[];
    transformative: OpportunityItem[];
  };
  learningPath: {
    level: 'beginner' | 'intermediate' | 'advanced';
    skills: string[];
    resources: LearningResource[];
    timeEstimate: string;
  };
  tools: {
    recommended: ToolRecommendation[];
    workflows: WorkflowExample[];
  };
  futureVision: {
    narrative: string;
    timeSavings: string;
    improvements: string[];
  };
  actionPlan: {
    immediate: string[];
    thirtyDay: string[];
    ninetyDay: string[];
  };
  generatedAt: Date;
}

export interface OpportunityItem {
  task: string;
  aiSolution: string;
  impact: 'high' | 'medium' | 'low';
  description: string;
}

export interface LearningResource {
  title: string;
  type: 'course' | 'tutorial' | 'documentation' | 'practice';
  url?: string;
  duration: string;
}

export interface ToolRecommendation {
  name: string;
  category: string;
  description: string;
  useCases: string[];
  difficulty: 'easy' | 'moderate' | 'advanced';
}

export interface WorkflowExample {
  title: string;
  steps: string[];
  tools: string[];
  outcome: string;
}
