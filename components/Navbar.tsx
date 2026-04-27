'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full bg-card border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">V</span>
          </div>
          <span className="text-sm font-medium text-foreground">Vortasky</span>
        </Link>

        <div className="flex gap-6 items-center">
          <Link
            href="/"
            className={`text-sm transition-colors ${
              pathname === '/'
                ? 'text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Home
          </Link>
          <Link
            href="/features"
            className={`text-sm transition-colors ${
              pathname === '/features'
                ? 'text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Features
          </Link>
          <Link
            href="/history"
            className={`text-sm transition-colors ${
              pathname === '/history'
                ? 'text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            History
          </Link>
          <button className="text-sm bg-primary text-primary-foreground hover:opacity-90 px-3 py-1.5 rounded transition-opacity">
            Sign in
          </button>
        </div>
      </div>
    </nav>
  );
}
