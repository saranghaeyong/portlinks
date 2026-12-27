import type { ReactNode } from 'react';

interface TerminalWindowProps {
  children: ReactNode;
  maxWidthClass?: string;
}

export function TerminalWindow({
  children,
  maxWidthClass = 'max-w-[880px]',
}: TerminalWindowProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] px-3 py-4 sm:px-6 sm:py-8 lg:py-12">
      <div className={`mx-auto w-full ${maxWidthClass}`}>
        <div className="terminal-panel overflow-hidden rounded-xl">{children}</div>
      </div>
    </div>
  );
}
