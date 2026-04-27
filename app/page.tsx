'use client';

import { GoalInput } from '@/components/GoalInput';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Main Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-8">
        <div className="space-y-6 max-w-3xl">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Simplify your workflow with AI-powered planning
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Break down complex goals into actionable steps. Vortasky uses advanced AI to help you plan, track, and achieve your objectives efficiently.
          </p>
        </div>

        <GoalInput />

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
          <div className="p-4 rounded border border-border bg-card/50">
            <div className="text-sm font-medium text-foreground mb-1">Smart Planning</div>
            <p className="text-xs text-muted-foreground">Break goals into clear, actionable steps</p>
          </div>
          <div className="p-4 rounded border border-border bg-card/50">
            <div className="text-sm font-medium text-foreground mb-1">Progress Tracking</div>
            <p className="text-xs text-muted-foreground">Monitor task completion in real-time</p>
          </div>
          <div className="p-4 rounded border border-border bg-card/50">
            <div className="text-sm font-medium text-foreground mb-1">Task Management</div>
            <p className="text-xs text-muted-foreground">Organize and manage your workflow</p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-foreground mb-12">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
              1
            </div>
            <h3 className="text-lg font-medium text-foreground">Enter Your Goal</h3>
            <p className="text-sm text-muted-foreground">
              Describe what you want to accomplish in simple terms.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-10 h-10 rounded bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
              2
            </div>
            <h3 className="text-lg font-medium text-foreground">AI Creates Plan</h3>
            <p className="text-sm text-muted-foreground">
              Our AI analyzes your goal and generates a detailed action plan.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-10 h-10 rounded bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
              3
            </div>
            <h3 className="text-lg font-medium text-foreground">Execute & Track</h3>
            <p className="text-sm text-muted-foreground">
              Follow the steps and track your progress as you go.
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-foreground mb-12">Powerful Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded border border-border bg-card/50 space-y-4">
            <h3 className="text-lg font-medium text-foreground">AI-Powered Decomposition</h3>
            <p className="text-sm text-muted-foreground">
              Automatically break down complex goals into manageable steps with intelligent analysis and recommendations.
            </p>
          </div>

          <div className="p-6 rounded border border-border bg-card/50 space-y-4">
            <h3 className="text-lg font-medium text-foreground">Real-time Progress Tracking</h3>
            <p className="text-sm text-muted-foreground">
              Monitor task completion and get instant updates on your progress towards your goals.
            </p>
          </div>

          <div className="p-6 rounded border border-border bg-card/50 space-y-4">
            <h3 className="text-lg font-medium text-foreground">Task History</h3>
            <p className="text-sm text-muted-foreground">
              Keep a complete record of all your goals, plans, and progress for future reference.
            </p>
          </div>

          <div className="p-6 rounded border border-border bg-card/50 space-y-4">
            <h3 className="text-lg font-medium text-foreground">Simple & Intuitive</h3>
            <p className="text-sm text-muted-foreground">
              Clean interface designed for productivity. No complex workflows or steep learning curve.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <div className="bg-card border border-border rounded p-12 text-center space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Ready to get started?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Start planning your goals now and experience the power of AI-assisted task management.
          </p>
          <Link href="/" className="inline-block bg-primary text-primary-foreground hover:opacity-90 font-medium px-6 py-2 rounded transition-opacity">
            Start Planning
          </Link>
        </div>
      </div>
    </div>
  );
}
