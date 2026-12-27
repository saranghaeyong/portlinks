import { useCallback, useMemo, useState } from 'react';
import { BootSequence } from '../components/BootSequence';
import { CommandInput } from '../components/CommandInput';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Introduction } from '../components/Introduction';
import { LinkList } from '../components/LinkList';
import { TerminalWindow } from '../components/TerminalWindow';
import { useDirectory } from '../hooks/useDirectory';
import type { Theme } from '../hooks/useTheme';
import { STORAGE_KEYS } from '../utils/storage';

interface HomeProps {
  theme: Theme;
  onToggleTheme: () => void;
}

function shouldShowBootSequence(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(STORAGE_KEYS.bootSeen) !== '1';
  } catch {
    return false;
  }
}

export function Home({ theme, onToggleTheme }: HomeProps) {
  const { categories, links, loading, error, refresh } = useDirectory();
  const [showBoot, setShowBoot] = useState<boolean>(shouldShowBootSequence);

  const visibleLinks = useMemo(() => links.filter((link) => link.is_visible), [links]);

  const finishBoot = useCallback(() => {
    setShowBoot(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEYS.bootSeen, '1');
    } catch {
      // Ignore storage write errors
    }
  }, []);

  return (
    <TerminalWindow>
      <a
        href="#destinations"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--accent-contrast)]"
      >
        Skip to links
      </a>

      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        statusLabel="ONLINE"
        brandHref="/"
      />

      <main>
        {showBoot ? (
          <BootSequence onComplete={finishBoot} />
        ) : (
          <div className="animate-subtle-in">
            <Introduction />
            <LinkList
              categories={categories}
              links={visibleLinks}
              loading={loading}
              error={error}
              onRetry={refresh}
            />
            <CommandInput categories={categories} links={visibleLinks} />
          </div>
        )}
      </main>

      <Footer categories={categories} links={visibleLinks} />
    </TerminalWindow>
  );
}
