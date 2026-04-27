'use client';

import Link from 'next/link';

export default function FeaturesPage() {
  const features = [
    {
      title: 'AI-Powered Planning',
      description: 'Automatically break down your goals into actionable steps using advanced AI analysis.',
    },
    {
      title: 'Progress Tracking',
      description: 'Monitor task completion with visual progress indicators and real-time updates.',
    },
    {
      title: 'Task Management',
      description: 'Organize and manage your workflow with an intuitive, distraction-free interface.',
    },
    {
      title: 'Plan History',
      description: 'Keep a complete record of all your goals, plans, and progress for future reference.',
    },
    {
      title: 'Simple Interface',
      description: 'Clean, minimal design that focuses on productivity without unnecessary complexity.',
    },
    {
      title: 'Fast Performance',
      description: 'Instant plan generation and seamless interactions with zero lag.',
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="space-y-4 mb-16 text-center">
          <h1 className="text-4xl font-bold text-foreground">Features</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for effective goal planning and task management.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all"
            >
              <h3 className="text-lg font-medium text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="p-8 rounded border border-border bg-card/50 text-center space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Ready to get started?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Create your first plan and start organizing your goals.
          </p>
          <Link href="/" className="inline-block bg-primary text-primary-foreground hover:opacity-90 font-medium px-6 py-2 rounded transition-opacity">
            Create Plan
          </Link>
        </div>
      </div>
    </div>
  );
}
