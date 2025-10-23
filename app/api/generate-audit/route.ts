import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { AUDIT_GENERATION_PROMPT } from '@/lib/prompts';
import { v4 as uuidv4 } from 'uuid';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // Build conversation transcript
    let transcript = '';
    messages.forEach((msg: any) => {
      const speaker = msg.role === 'assistant' ? 'Scout' : 'User';
      transcript += `${speaker}: ${msg.content}\n\n`;
    });

    // Call Claude to generate the audit
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      temperature: 1,
      system: AUDIT_GENERATION_PROMPT,
      messages: [
        {
          role: 'user',
          content: `CONVERSATION TRANSCRIPT:\n${transcript}\n\nNow generate the complete JSON audit report:`,
        },
      ],
    });

    let auditText = response.content[0].type === 'text' 
      ? response.content[0].text 
      : '';

    // Clean up the response - remove markdown code blocks if present
    auditText = auditText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    // Parse the JSON
    let auditData;
    try {
      auditData = JSON.parse(auditText);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Received text:', auditText);
      
      // Attempt to extract JSON from the response
      const jsonMatch = auditText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        auditData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse audit JSON');
      }
    }

    // Add metadata
    auditData.id = uuidv4();
    auditData.generatedAt = new Date().toISOString();

    return NextResponse.json(auditData);
  } catch (error) {
    console.error('Audit generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate audit' },
      { status: 500 }
    );
  }
}
