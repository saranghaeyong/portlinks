import { RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { Category, LinkRecord } from '../types/database';
import { LinkItem } from './LinkItem';

interface LinkListProps {
  categories: Category[];
  links: LinkRecord[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function LinkList({ categories, links, loading, error, onRetry }: LinkListProps) {
  const categoryNameMap = new Map(categories.map((cat) => [cat.id, cat.name]));
  const featuredLinks = links.filter((link) => link.is_featured);

  const grouped = categories.map((category) => ({
    category,
    items: links.filter((link) => link.category_id === category.id),
  }));

  const uncategorizedLinks = links.filter((link) => !categoryNameMap.has(link.category_id));

  if (loading) {
    return (
      <section aria-busy="true" aria-label="Loading directory" className="px-5 py-8 sm:px-8">
        <p className="font-mono text-xs text-[var(--accent)] sm:text-sm">
          {PROFILE.promptHost} <span className="text-[var(--text-secondary)]">ls ./destinations</span>
        </p>
        <div className="mt-5 space-y-3">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="h-14 animate-pulse rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)]"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section role="alert" className="px-5 py-8 sm:px-8">
        <div className="rounded-lg border border-[var(--danger-border)] bg-[var(--danger-soft)] px-4 py-4">
          <p className="font-mono text-xs font-semibold text-[var(--danger)]">
            Unable to load directory
          </p>
          <p className="mt-1 text-sm text-[var(--text-primary)]">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <div id="destinations" className="divide-y divide-[var(--border-subtle)]">
      {featuredLinks.length > 0 && (
        <section aria-labelledby="featured-heading" className="px-5 py-7 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="featured-heading"
              className="font-mono text-xs font-medium text-[var(--accent)] sm:text-sm"
            >
              {PROFILE.promptHost}{' '}
              <span className="text-[var(--text-primary)]">ls ./featured</span>
            </h2>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {featuredLinks.length} {featuredLinks.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="mt-4 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            {featuredLinks.map((link, idx) => (
              <LinkItem
                key={`featured-${link.id}`}
                link={link}
                categoryName={categoryNameMap.get(link.category_id)}
                showCategory
                index={idx}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="directory-heading" className="px-5 py-7 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="directory-heading"
            className="font-mono text-xs font-medium text-[var(--accent)] sm:text-sm"
          >
            {PROFILE.promptHost}{' '}
            <span className="text-[var(--text-primary)]">ls ./destinations</span>
          </h2>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {links.length} {links.length === 1 ? 'link' : 'links'} · {categories.length}{' '}
            {categories.length === 1 ? 'category' : 'categories'}
          </span>
        </div>

        {categories.length === 0 && links.length === 0 ? (
          <div className="mt-5 rounded-lg border border-dashed border-[var(--border-strong)] px-4 py-8 text-center">
            <p className="font-mono text-sm text-[var(--text-primary)]">Directory is empty</p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              No public categories or links have been published yet.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {grouped.map(({ category, items }) => (
              <div key={category.id} id={`category-${category.slug}`}>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    <span className="mr-1.5 text-[var(--accent)]">/</span>
                    {category.name}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {items.length} {items.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)] px-4 py-4 font-mono text-xs text-[var(--text-secondary)]">
                    No links published in {category.name} yet.
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                    {items.map((link) => (
                      <LinkItem key={link.id} link={link} categoryName={category.name} />
                    ))}
                  </div>
                )}
              </div>
            ))}

            {uncategorizedLinks.length > 0 && (
              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    <span className="mr-1.5 text-[var(--accent)]">/</span>
                    Other
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {uncategorizedLinks.length}
                  </span>
                </div>
                <div className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  {uncategorizedLinks.map((link) => (
                    <LinkItem key={link.id} link={link} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
