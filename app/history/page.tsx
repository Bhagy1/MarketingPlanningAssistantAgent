'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStoredUserId } from '@/lib/user-id';

interface Task {
  id: string;
  goal: string;
  status: 'active' | 'completed';
  steps: Array<{
    id: string;
    title: string;
    status: 'pending' | 'in_progress' | 'completed';
  }>;
  createdAt: Date;
  completedAt?: Date;
}

export default function HistoryPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    const loadTasks = async () => {
      const userId = getStoredUserId();

      if (!userId) {
        setTasks([]);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/tasks?userId=${userId}`);

        if (response.ok) {
          const data = await response.json();
          setTasks(data.tasks);
        } else {
          setError('Failed to load tasks');
        }
      } catch (err) {
        setError('Failed to load tasks');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return task.status === 'active';
    if (filter === 'completed') return task.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-background pt-16 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="space-y-4 mb-8">
          <h1 className="text-3xl font-bold text-foreground">Plan History</h1>
          <p className="text-muted-foreground max-w-2xl">
            All your goals and their progress in one place.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-8">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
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
              <p className="text-muted-foreground">Loading plans...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center space-y-4 h-64 flex flex-col items-center justify-center">
            <p className="text-destructive">{error}</p>
            <Link href="/" className="text-primary hover:opacity-80 text-sm font-medium">
              Back to Home
            </Link>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center space-y-4 h-64 flex flex-col items-center justify-center">
            <p className="text-muted-foreground">No {filter !== 'all' ? filter : ''} plans yet</p>
            <Link href="/" className="text-primary hover:opacity-80 text-sm font-medium">
              Create your first plan
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredTasks.map((task) => {
              const completedSteps = task.steps.filter((s) => s.status === 'completed').length;
              const progressPercent =
                task.steps.length > 0 ? Math.round((completedSteps / task.steps.length) * 100) : 0;

              return (
                <Link key={task.id} href={`/task/${task.id}`}>
                  <div className="p-5 rounded border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all cursor-pointer group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                          {task.goal}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {task.steps.length} steps · {new Date(task.createdAt).toLocaleDateString()}
                        </p>

                        {/* Progress Bar */}
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {completedSteps}/{task.steps.length}
                            </span>
                            <span className="text-xs font-medium text-primary">{progressPercent}%</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            task.status === 'completed'
                              ? 'bg-primary/20 text-primary'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          {task.status === 'completed' ? 'Done' : 'Active'}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
