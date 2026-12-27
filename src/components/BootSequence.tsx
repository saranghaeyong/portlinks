import { useEffect, useState } from 'react';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  'Initializing SARANG.SYS terminal directory...',
  'Loading profile metadata and theme preferences...',
  'Directory ready.',
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: number[] = [];

    timers.push(window.setTimeout(() => setVisibleCount(2), 240));
    timers.push(window.setTimeout(() => setVisibleCount(3), 520));
    timers.push(window.setTimeout(onComplete, 920));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  return (
    <section
      aria-label="Terminal initialization"
      className="flex min-h-[260px] flex-col justify-between px-5 py-8 sm:px-8 sm:py-10"
    >
      <div className="space-y-2.5 font-mono text-xs sm:text-sm">
        <p className="text-[var(--accent)]">user@sarang:~$ ./start --minimal</p>
        <div className="space-y-1.5 pt-2 text-[var(--text-secondary)]">
          {BOOT_LINES.slice(0, visibleCount).map((line, index) => (
            <p key={line} className="animate-subtle-in">
              <span className="mr-2 text-[var(--accent)]">[{index === BOOT_LINES.length - 1 ? 'OK' : '..'}]</span>
              {line}
            </p>
          ))}
        </div>
        <p className="pt-2 text-[var(--text-primary)]">
          <span className="terminal-cursor" aria-hidden="true" />
        </p>
      </div>

      <div className="pt-6">
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          Skip intro
        </button>
      </div>
    </section>
  );
}
