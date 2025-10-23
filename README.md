# AI Learning Audit Me 🚀

A fun, smart, and interactive web app that provides personalized AI readiness audits. Chat with Scout, our friendly AI advisor, and get actionable insights on how AI can transform your work!

## Features

- 🤖 **Interactive Chat**: Natural conversation with Scout to understand your work
- 📊 **Personalized Audit**: Comprehensive analysis tailored to your role and tasks
- 🎯 **Action Plan**: Clear steps for immediate, 30-day, and 90-day AI integration
- 🛠️ **Tool Recommendations**: Specific AI tools matched to your needs
- 📚 **Learning Path**: Curated resources based on your experience level
- ✨ **Future Vision**: Inspiring narrative of your AI-enhanced work life

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Your `.env.local` file is already configured with your Anthropic API key!

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude Sonnet 4.5
- **Deployment**: Vercel-ready

## How It Works

1. **Discovery Phase**: Scout asks 4-8 conversational questions about your work
2. **Analysis Phase**: AI analyzes your responses to identify opportunities
3. **Audit Report**: Generates a comprehensive, personalized report with:
   - Work profile summary
   - AI opportunity map (Quick wins, Medium-term, Transformative)
   - Personalized learning path
   - Tool & workflow recommendations
   - Inspiring future vision narrative
   - Actionable 3-month plan

## Project Structure

```
ai-learning-audit-me/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Chat conversation handler
│   │   └── generate-audit/route.ts # Audit generation
│   ├── page.tsx                    # Main page with state management
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles + animations
├── components/
│   ├── ChatInterface.tsx           # Main chat UI
│   ├── MessageBubble.tsx          # Chat message component
│   ├── AuditReport.tsx            # Beautiful audit display
│   └── LoadingAnimation.tsx       # Loading states
├── lib/
│   ├── types.ts                   # TypeScript interfaces
│   └── prompts.ts                 # AI system prompts
└── package.json
```

## Deploy to Vercel

### Option 1: Deploy from Windsurf

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and you're live! 🎉

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add your `ANTHROPIC_API_KEY` environment variable
6. Click "Deploy"

Done! Your app will be live at `your-project.vercel.app`

## Customization

### Change the Color Scheme

Edit `tailwind.config.js` to update the gradient colors:

```js
backgroundImage: {
  'cool-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  // Add your own!
}
```

### Modify Scout's Personality

Edit `CONVERSATION_SYSTEM_PROMPT` in `lib/prompts.ts` to change how Scout behaves.

### Adjust Audit Structure

Modify `AUDIT_GENERATION_PROMPT` in `lib/prompts.ts` to change what's included in reports.

## Environment Variables

Required:
- `ANTHROPIC_API_KEY` - Your Anthropic API key (already set in `.env.local`)

## Tips for Best Results

- Be specific about your role and tasks during the chat
- Mention your current tools and workflows
- Share your pain points and goals
- The more context you provide, the better your audit!

## License

MIT - Feel free to use and modify for your projects!

## Support

Questions or issues? The code is well-commented and TypeScript provides great intellisense. Check the API routes in `app/api/` to understand the flow!

---

Built with ❤️ using Claude Sonnet 4.5 and Next.js
