'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { StepList } from '@/components/StepList';

interface Step {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt?: Date;
}

interface Task {
  id: string;
  goal: string;
  status: string;
  steps: Step[];
  createdAt: Date;
  completedAt?: Date;
}

export default function TaskPage() {
  const params = useParams();
  const taskId = params.id as string;
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTask = async () => {
      try {
        const response = await fetch(`/api/tasks/${taskId}`);

        if (response.ok) {
          const data = await response.json();
          setTask(data.task);
        } else {
          setError(response.status === 404 ? 'Task not found' : 'Failed to load task');
        }
      } catch (err) {
        setError('Failed to load task');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (taskId) {
      loadTask();
    }
  }, [taskId]);

  const handleStepUpdate = (updatedSteps: Step[]) => {
    if (task) {
      setTask({ ...task, steps: updatedSteps });
    }
  };

  const completedSteps = task?.steps.filter((s) => s.status === 'completed').length || 0;
  const totalSteps = task?.steps.length || 0;
  const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  return (
    <div className="min-h-screen bg-background pt-16 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center space-y-4">
              <svg className="w-8 h-8 animate-spin mx-auto text-primary" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <p className="text-muted-foreground">Loading plan...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center space-y-4 h-64 flex flex-col items-center justify-center">
            <p className="text-destructive">{error}</p>
            <button
              onClick={() => window.location.href = '/'}
              className="text-primary hover:opacity-80 text-sm font-medium"
            >
              Back to Home
            </button>
          </div>
        ) : task ? (
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <button
                onClick={() => window.location.href = '/'}
                className="text-primary hover:opacity-80 text-sm font-medium flex items-center gap-1"
              >
                ← Back
              </button>

              <div>
                <h1 className="text-3xl font-bold text-foreground">{task.goal}</h1>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <span
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    task.status === 'completed'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {task.status === 'completed' ? 'Completed' : 'In Progress'}
                </span>

                <span className="text-muted-foreground text-sm">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Progress</span>
                <span className="text-sm font-medium text-primary">{progressPercent}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {completedSteps} of {totalSteps} steps completed
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-foreground">Action Steps</h2>
              <StepList
                taskId={taskId}
                steps={task.steps}
                onStepUpdate={handleStepUpdate}
              />
            </div>

            {/* Info Box */}
            <div className="p-6 rounded border border-border bg-card/50 space-y-3">
              <h3 className="font-medium text-foreground">How to use</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary flex-shrink-0">1</span>
                  <span>Click &quot;Done&quot; on each step as you complete it</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary flex-shrink-0">2</span>
                  <span>Use &quot;Undo&quot; to mark a step as incomplete if needed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary flex-shrink-0">3</span>
                  <span>Your progress is automatically saved and synced</span>
                </li>
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
