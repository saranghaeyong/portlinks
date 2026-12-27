import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Introduction() {
  const [typedGreeting, setTypedGreeting] = useState<string>(() =>
    prefersReducedMotion() ? PROFILE.greeting : '',
  );
  const [doneTyping, setDoneTyping] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) {
      setTypedGreeting(PROFILE.greeting);
      setDoneTyping(true);
      return;
    }

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedGreeting(PROFILE.greeting.slice(0, index));
      if (index >= PROFILE.greeting.length) {
        window.clearInterval(interval);
        setDoneTyping(true);
      }
    }, 36);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      aria-labelledby="profile-heading"
      className="border-b border-[var(--border-subtle)] px-5 py-8 sm:px-8 sm:py-10"
    >
      <p className="font-mono text-xs text-[var(--accent)] sm:text-sm">
        <span>{PROFILE.promptHost}</span>{' '}
        <span className="text-[var(--text-secondary)]">whoami</span>
      </p>

      <div className="mt-5 space-y-3">
        <p className="min-h-[1.25rem] font-mono text-xs text-[var(--text-secondary)] sm:text-sm">
          {typedGreeting}
          {!doneTyping && <span className="ml-1 terminal-cursor" aria-hidden="true" />}
        </p>

        <h1
          id="profile-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]"
        >
          {PROFILE.name}
          <span className="ml-2 inline-block align-baseline text-xl sm:text-2xl">
            <span className="terminal-cursor" aria-hidden="true" />
          </span>
        </h1>

        <p className="font-mono text-xs leading-relaxed text-[var(--accent)] sm:text-sm">
          {PROFILE.subtitle}
        </p>

        <p className="max-w-[65ch] pt-1 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
          {PROFILE.intro}
        </p>
      </div>
    </section>
  );
}
