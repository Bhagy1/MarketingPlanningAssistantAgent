import { connectDB } from '@/lib/db';
import { Task } from '@/lib/models/Task';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }

    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      tasks: tasks.map((task) => ({
        id: task._id.toString(),
        goal: task.goal,
        status: task.status,
        steps: task.steps,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
        completedAt: task.completedAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}
