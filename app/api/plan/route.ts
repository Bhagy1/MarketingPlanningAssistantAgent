import { connectDB } from '@/lib/db';
import { Task } from '@/lib/models/Task';
import { AISession } from '@/lib/models/AISession';
import { Groq } from 'groq-sdk';
import { NextRequest, NextResponse } from 'next/server';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { goal, userId } = await request.json();

    if (!goal || !userId) {
      return NextResponse.json({ error: 'Missing goal or userId' }, { status: 400 });
    }

    const task = new Task({
      userId,
      goal,
      steps: [],
      status: 'active',
    });

    await task.save();

    const aiSession = new AISession({
      taskId: task._id.toString(),
      userId,
      goal,
      messages: [
        {
          role: 'user',
          content: goal,
          timestamp: new Date(),
        },
      ],
      isGenerating: true,
    });

    await aiSession.save();

    const prompt = `You are an expert AI assistant that helps break down goals into actionable steps. 
    
The user has the following goal: "${goal}"

Please provide exactly 5-9(minimum required) specific, actionable steps to achieve this goal. Format your response as a JSON array with objects containing "title" field only. 
Example format: [{"title": "Step 1"}, {"title": "Step 2"}]

Provide ONLY the JSON array, no additional text.`;

    const stream = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      stream: true,
      temperature: 0.7,
      max_tokens: 1024,
    });

    let fullResponse = '';
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      fullResponse += content;
    }

    let steps = [];
    try {
      const jsonMatch = fullResponse.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        steps = JSON.parse(jsonMatch[0]);
      }
    } catch (e) {
      console.error('Failed to parse AI response:', e);
      steps = [
        { title: 'Research and gather information' },
        { title: 'Create a detailed plan' },
        { title: 'Execute the plan' },
        { title: 'Monitor progress' },
        { title: 'Complete and review' },
      ];
    }

    const formattedSteps = steps.map((step: any, index: number) => ({
      id: `step-${index}`,
      title: step.title || `Step ${index + 1}`,
      status: 'pending',
      createdAt: new Date(),
    }));

    task.steps = formattedSteps;
    await task.save();

    aiSession.generatedSteps = formattedSteps.map((s: { id: string; title: string; status: string }) => ({
      id: s.id,
      title: s.title,
      status: s.status,
    }));
    aiSession.messages.push({
      role: 'assistant',
      content: fullResponse,
      timestamp: new Date(),
    });
    aiSession.isGenerating = false;
    await aiSession.save();

    return NextResponse.json({
      success: true,
      taskId: task._id.toString(),
      goal: task.goal,
      steps: formattedSteps,
    });
  } catch (error) {
    console.error('Error in plan generation:', error);
    return NextResponse.json({ error: 'Failed to generate plan' }, { status: 500 });
  }
}
