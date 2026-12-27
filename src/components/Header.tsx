import type { ReactNode } from 'react';
import { PROFILE } from '../data/profile';
import type { Theme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  statusLabel: string;
  brandHref?: string;
  onBrandClick?: () => void;
  rightSlot?: ReactNode;
}

export function Header({
  theme,
  onToggleTheme,
  statusLabel,
  brandHref = '/',
  onBrandClick,
  rightSlot,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)] px-4 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] opacity-85" />
        </div>
        <a
          href={brandHref}
          onClick={(event) => {
            if (onBrandClick) {
              event.preventDefault();
              onBrandClick();
            }
          }}
          className="font-mono text-sm font-semibold tracking-wider text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent)]"
        >
          {PROFILE.brand}
        </a>
        <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
          /
        </span>
        <span className="truncate font-mono text-xs text-[var(--text-secondary)]">
          {statusLabel}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {rightSlot}
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
