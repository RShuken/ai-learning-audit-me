# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React Frontend                         │  │
│  │  ┌────────────┐  ┌──────────────┐  ┌────────────────┐  │  │
│  │  │   Chat     │  │   Loading    │  │  Audit Report  │  │  │
│  │  │ Interface  │→ │   Screen     │→ │    Display     │  │  │
│  │  └────────────┘  └──────────────┘  └────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ↕ HTTP                                 │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS SERVER (Vercel)                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                     API Routes                            │  │
│  │  ┌────────────────┐         ┌─────────────────────┐     │  │
│  │  │  /api/chat     │         │ /api/generate-audit │     │  │
│  │  │                │         │                     │     │  │
│  │  │ • Manages      │         │ • Receives full     │     │  │
│  │  │   conversation │         │   conversation      │     │  │
│  │  │ • Calls Claude │         │ • Generates audit   │     │  │
│  │  │   for responses│         │ • Returns JSON      │     │  │
│  │  └────────────────┘         └─────────────────────┘     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ↕ HTTPS                                │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    ANTHROPIC CLAUDE API                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Claude Sonnet 4.5 Model                      │  │
│  │                                                            │  │
│  │  • Natural language understanding                         │  │
│  │  • Conversational AI (Scout personality)                  │  │
│  │  • Complex reasoning and analysis                         │  │
│  │  • Structured JSON generation                             │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Phase 1: Conversation
```
User types message
    ↓
ChatInterface.tsx captures input
    ↓
POST to /api/chat with message history
    ↓
API route sends to Claude with CONVERSATION_SYSTEM_PROMPT
    ↓
Claude responds as "Scout"
    ↓
Response displayed in chat
    ↓
Repeat until conversation complete (4-8 exchanges)
```

### Phase 2: Audit Generation
```
Chat marked as complete
    ↓
Loading screen displayed
    ↓
POST to /api/generate-audit with full conversation
    ↓
API route formats conversation as transcript
    ↓
Sends to Claude with AUDIT_GENERATION_PROMPT
    ↓
Claude analyzes and returns structured JSON
    ↓
JSON parsed and validated
    ↓
AuditReport component renders beautiful UI
```

## Component Hierarchy

```
App (page.tsx)
├── ChatInterface
│   ├── MessageBubble (multiple)
│   │   └── User/Scout message content
│   └── LoadingAnimation
│       └── Typing indicator
│
├── Loading Screen
│   └── Progress indicators
│
└── AuditReport
    ├── Work Profile Section
    ├── AI Opportunities Section
    │   ├── Quick Wins
    │   ├── Medium-Term Gains
    │   └── Transformative Changes
    ├── Learning Path Section
    ├── Tools & Workflows Section
    ├── Future Vision Section
    └── Action Plan Section
```

## File Structure & Responsibilities

```
app/
├── page.tsx                    # Main app, state management
├── layout.tsx                  # Root layout, metadata
├── globals.css                 # Global styles, animations
└── api/
    ├── chat/route.ts          # Conversation handler
    │   • Receives messages
    │   • Calls Claude API
    │   • Returns responses
    │   • Detects conversation completion
    │
    └── generate-audit/route.ts # Audit generator
        • Receives conversation
        • Formats as transcript
        • Calls Claude API
        • Parses JSON response
        • Returns structured audit

components/
├── ChatInterface.tsx           # Main chat UI
│   • Message state management
│   • Input handling
│   • API communication
│   • Conversation flow control
│
├── MessageBubble.tsx          # Individual messages
│   • User/Scout styling
│   • Animation triggers
│   • Message formatting
│
├── LoadingAnimation.tsx       # Loading states
│   • Typing indicators
│   • Progress animations
│
└── AuditReport.tsx           # Audit display
    • Report rendering
    • Section organization
    • Data visualization
    • Action buttons

lib/
├── types.ts                   # TypeScript interfaces
│   • Message
│   • ConversationState
│   • AuditReport
│   • OpportunityItem
│   • ToolRecommendation
│   • etc.
│
└── prompts.ts                # AI system prompts
    • CONVERSATION_SYSTEM_PROMPT
    • AUDIT_GENERATION_PROMPT
    • Helper functions
```

## State Management

### ChatInterface State
```typescript
messages: Message[]           // Conversation history
input: string                // Current input
isLoading: boolean           // Waiting for response
hasStarted: boolean          // Conversation begun
```

### Main App State
```typescript
stage: 'chat' | 'generating' | 'report'
auditReport: AuditReportType | null
```

## API Request/Response Format

### /api/chat
**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "I'm a writer" },
    { "role": "assistant", "content": "Great! What do you write?" }
  ]
}
```

**Response:**
```json
{
  "message": "What takes up most of your time?",
  "isComplete": false
}
```

### /api/generate-audit
**Request:**
```json
{
  "messages": [
    // Full conversation array
  ]
}
```

**Response:**
```json
{
  "id": "uuid",
  "workProfile": { ... },
  "opportunities": { ... },
  "learningPath": { ... },
  "tools": { ... },
  "futureVision": { ... },
  "actionPlan": { ... },
  "generatedAt": "2025-10-21T..."
}
```

## Environment Variables

```bash
ANTHROPIC_API_KEY=sk-ant-api03-...
```

Used by:
- `/api/chat/route.ts` - For conversation
- `/api/generate-audit/route.ts` - For audit generation

## Styling System

### Tailwind Configuration
- **Primary colors**: Purple/Indigo gradient
- **Accent colors**: Cyan/Blue
- **Custom gradients**: cool-gradient, smart-gradient, fun-gradient
- **Custom animations**: fadeInUp, pulse, shimmer

### Component Styling Patterns
- Chat bubbles: Rounded, shadowed, gradient backgrounds
- Buttons: Gradient fills, hover effects, transforms
- Cards: White backgrounds, subtle borders, hover states
- Loading: Animated dots, pulsing elements

## Performance Considerations

### Optimizations
- ✅ Server-side API routes (no client-side API keys)
- ✅ Streaming disabled for complete responses
- ✅ Minimal client-side state
- ✅ Efficient re-renders with React keys
- ✅ Lazy loading not needed (single-page app)

### Vercel Deployment Benefits
- Edge function optimization
- Automatic caching
- CDN distribution
- Zero-config setup

## Security

### API Key Protection
- ✅ Never exposed to client
- ✅ Server-side only
- ✅ Environment variable
- ✅ Not in version control (.gitignore)

### Input Validation
- Client-side: Trim whitespace, prevent empty
- Server-side: Type checking, error handling

### Rate Limiting
- Consider adding for production
- Vercel provides DDoS protection

## Scalability

### Current Architecture
- Stateless API routes ✓
- No database (stateless sessions) ✓
- Scales horizontally on Vercel ✓

### Future Enhancements
- Add Redis for session storage
- Add PostgreSQL for saved audits
- Add queue for long-running audits
- Add caching layer for common responses

## Monitoring & Debugging

### Development
- Browser console for client errors
- Terminal logs for API errors
- React DevTools for component state
- Network tab for API calls

### Production (Vercel)
- Function logs in dashboard
- Error tracking
- Analytics
- Performance metrics

---

This architecture provides a solid foundation for a production-ready application with room to grow!
