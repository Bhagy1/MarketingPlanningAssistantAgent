import { connectDB } from '@/lib/db';
import { Task } from '@/lib/models/Task';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;

    const { stepId, status } = await request.json();

    if (!stepId || !status) {
      return NextResponse.json({ error: 'Missing stepId or status' }, { status: 400 });
    }

    const task = await Task.findById(id);

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    const stepIndex = task.steps.findIndex((s: any) => s.id === stepId);
    if (stepIndex !== -1) {
      task.steps[stepIndex].status = status;
    }

    const allCompleted = task.steps.every((s: any) => s.status === 'completed');
    if (allCompleted) {
      task.status = 'completed';
      task.completedAt = new Date();
    }

    await task.save();

    return NextResponse.json({
      success: true,
      task: {
        id: task._id.toString(),
        goal: task.goal,
        status: task.status,
        steps: task.steps,
      },
    });
  } catch (error) {
    console.error('Error updating task status:', error);
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 });
  }
}
