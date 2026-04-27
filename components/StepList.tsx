'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Step {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt?: Date;
}

interface StepListProps {
  taskId: string;
  steps: Step[];
  onStepUpdate?: (updatedSteps: Step[]) => void;
}

export function StepList({ taskId, steps, onStepUpdate }: StepListProps) {
  const [updatingSteps, setUpdatingSteps] = useState<Set<string>>(new Set());
  const [localSteps, setLocalSteps] = useState(steps);
  const router = useRouter();

  const updateStepStatus = async (stepId: string, newStatus: 'pending' | 'in_progress' | 'completed') => {
    setUpdatingSteps((prev) => new Set([...prev, stepId]));

    try {
      const response = await fetch(`/api/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stepId, status: newStatus }),
      });

      if (response.ok) {
        const data = await response.json();
        setLocalSteps(data.task.steps);
        if (onStepUpdate) {
          onStepUpdate(data.task.steps);
        }
      }
    } catch (error) {
      console.error('Failed to update step:', error);
    } finally {
      setUpdatingSteps((prev) => {
        const newSet = new Set(prev);
        newSet.delete(stepId);
        return newSet;
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-primary/20 border-primary/40';
      case 'in_progress':
        return 'bg-primary/10 border-primary/30';
      default:
        return 'bg-muted border-border';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-primary text-primary-foreground';
      case 'in_progress':
        return 'bg-primary/80 text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-2">
      {localSteps.map((step, index) => (
        <div
          key={step.id}
          className={`group p-4 rounded border transition-all ${getStatusColor(step.status)}`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${getStatusBadgeColor(step.status)}`}>
                {updatingSteps.has(step.id) ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className={`font-medium leading-tight ${step.status === 'completed' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                {step.title}
              </p>
            </div>

            <div className="flex-shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {step.status !== 'completed' && (
                <button
                  onClick={() => updateStepStatus(step.id, 'completed')}
                  disabled={updatingSteps.has(step.id)}
                  className="px-2 py-1 rounded text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  Done
                </button>
              )}

              {step.status === 'completed' && (
                <button
                  onClick={() => updateStepStatus(step.id, 'pending')}
                  disabled={updatingSteps.has(step.id)}
                  className="px-2 py-1 rounded text-xs font-medium border border-border text-muted-foreground hover:text-foreground disabled:opacity-50 transition-colors"
                >
                  Undo
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
