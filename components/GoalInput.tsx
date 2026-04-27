'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getOrCreateUserId } from '@/lib/user-id';

interface GoalInputProps {
  onSubmit?: (taskId: string) => void;
}

export function GoalInput({ onSubmit }: GoalInputProps) {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!goal.trim()) {
      setError('Please enter a goal');
      return;
    }

    setLoading(true);

    try {
      const userId = getOrCreateUserId();
      const response = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan');
      }

      const data = await response.json();
      setGoal('');

      if (onSubmit) {
        onSubmit(data.taskId);
      } else {
        router.push(`/task/${data.taskId}`);
      }
    } catch (err) {
      setError('Failed to generate plan. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Enter your goal... (e.g., Build a mobile app, Learn React)"
            disabled={loading}
            className="w-full px-4 py-3 rounded bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all disabled:opacity-50"
          />
        </div>

        {error && <p className="text-destructive text-sm">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-primary text-primary-foreground hover:opacity-90 font-medium py-2 rounded transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Generating plan...
              </>
            ) : (
              'Create Plan'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
