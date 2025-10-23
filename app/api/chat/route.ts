import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { CONVERSATION_SYSTEM_PROMPT } from '@/lib/prompts';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // Build the conversation history for Claude
    let claudeMessages = messages.map((msg: any) => ({
      role: msg.role === 'assistant' ? 'assistant' : 'user',
      content: msg.content,
    }));

    // If no messages, start with a greeting request
    if (claudeMessages.length === 0) {
      claudeMessages = [{
        role: 'user',
        content: 'Hi! I want to learn about AI opportunities for my work.'
      }];
    }

    // Ensure all messages have content
    claudeMessages = claudeMessages.filter((msg: any) => msg.content && msg.content.trim());

    // Call Claude API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: CONVERSATION_SYSTEM_PROMPT,
      messages: claudeMessages,
    });

    const assistantMessage = response.content[0].type === 'text' 
      ? response.content[0].text 
      : '';

    // Check if the conversation should end
    const isComplete = assistantMessage.toLowerCase().includes('personalized ai learning audit') ||
                       assistantMessage.toLowerCase().includes('put together your') ||
                       messages.length >= 16; // Max 8 exchanges (16 messages)

    return NextResponse.json({
      message: assistantMessage,
      isComplete,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
