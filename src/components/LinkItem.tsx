import { ArrowUpRight, Mail } from 'lucide-react';
import { formatDisplayHost, isMailtoUrl, isSafeHref } from '../lib/validation';
import type { LinkRecord } from '../types/database';
import { IconRenderer } from './IconRenderer';

interface LinkItemProps {
  link: LinkRecord;
  categoryName?: string;
  showCategory?: boolean;
  index?: number;
}

export function LinkItem({
  link,
  categoryName,
  showCategory = false,
  index,
}: LinkItemProps) {
  const safe = isSafeHref(link.url);
  const mailto = isMailtoUrl(link.url);
  const displayHost = formatDisplayHost(link.url);

  if (!safe) {
    return null;
  }

  return (
    <a
      href={link.url}
      target={mailto ? undefined : '_blank'}
      rel={mailto ? undefined : 'noopener noreferrer'}
      aria-label={`${link.title}${mailto ? ' (email)' : ' (opens in a new tab)'}`}
      className="group flex min-h-[56px] w-full items-start justify-between gap-4 px-3 py-3.5 transition-colors duration-150 hover:bg-[var(--bg-hover)] focus-visible:bg-[var(--bg-hover)] sm:items-center sm:px-4"
    >
      <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center">
        <span
          className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)] text-[var(--text-secondary)] transition-colors duration-150 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] sm:mt-0"
          aria-hidden="true"
        >
          <IconRenderer name={link.icon} className="h-4 w-4" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {typeof index === 'number' && (
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
            <span className="text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)] sm:text-[15px]">
              {link.title}
            </span>
            {showCategory && categoryName && (
              <>
                <span className="text-xs text-[var(--text-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {categoryName}
                </span>
              </>
            )}
            {link.is_featured && !showCategory && (
              <>
                <span className="text-xs text-[var(--text-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs text-[var(--accent)]">pinned</span>
              </>
            )}
          </div>

          {link.description && (
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              {link.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 pt-1 sm:pt-0">
        <span className="hidden max-w-[200px] truncate font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--text-secondary)] md:inline">
          {displayHost}
        </span>
        {mailto ? (
          <Mail
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
            aria-hidden="true"
          />
        ) : (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
            aria-hidden="true"
          />
        )}
      </div>
    </a>
  );
}
