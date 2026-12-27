import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { isMailtoUrl, isSafeHref } from '../lib/validation';
import type { Category, LinkRecord } from '../types/database';

interface CommandOutputLine {
  text: string;
  link?: { label: string; url: string };
}

interface CommandEntry {
  id: string;
  command: string;
  lines: CommandOutputLine[];
}

interface CommandInputProps {
  categories: Category[];
  links: LinkRecord[];
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'links',
  'portfolio',
  'certificates',
  'projects',
  'clear',
] as const;

export function CommandInput({ categories, links }: CommandInputProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 20));
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const categoryMap = new Map(categories.map((c) => [c.id, c]));
    let lines: CommandOutputLine[] = [];

    switch (cmd) {
      case 'help':
        lines = [
          { text: 'Available optional commands:' },
          { text: '  help          Show this command reference' },
          { text: '  about         Display identity and focus areas' },
          { text: '  links         List all visible directory links' },
          { text: '  portfolio     Show the primary portfolio destination' },
          { text: '  certificates  List certificate and academic entries' },
          { text: '  projects      List software and machine learning projects' },
          { text: '  clear         Clear command output' },
        ];
        break;

      case 'about':
        lines = [
          { text: `${PROFILE.name}` },
          { text: PROFILE.subtitle },
          { text: PROFILE.intro },
        ];
        break;

      case 'links': {
        if (links.length === 0) {
          lines = [{ text: 'No visible links are currently published.' }];
        } else {
          lines = links.map((link) => {
            const cat = categoryMap.get(link.category_id)?.name ?? 'General';
            return {
              text: `[${cat}] `,
              link: isSafeHref(link.url) ? { label: link.title, url: link.url } : undefined,
            };
          });
        }
        break;
      }

      case 'portfolio': {
        const match = links.find(
          (l) =>
            l.title.toLowerCase().includes('portfolio') ||
            l.url.toLowerCase().includes('sarangrn.vercel.app'),
        );
        const targetUrl = match && isSafeHref(match.url) ? match.url : PROFILE.portfolioUrl;
        lines = [
          {
            text: 'Primary portfolio: ',
            link: { label: match?.title ?? 'Portfolio', url: targetUrl },
          },
        ];
        break;
      }

      case 'certificates': {
        const matches = links.filter((l) => {
          const cat = categoryMap.get(l.category_id);
          return (
            l.title.toLowerCase().includes('certif') ||
            l.description.toLowerCase().includes('certif') ||
            cat?.slug.includes('achieve') ||
            cat?.slug.includes('academic') ||
            cat?.slug.includes('certif')
          );
        });
        lines =
          matches.length > 0
            ? matches.map((l) => ({
                text: `${categoryMap.get(l.category_id)?.name ?? 'Achievements'}: `,
                link: isSafeHref(l.url) ? { label: l.title, url: l.url } : undefined,
              }))
            : [{ text: 'No certificate links found yet. Check back after updates.' }];
        break;
      }

      case 'projects': {
        const matches = links.filter((l) => {
          const cat = categoryMap.get(l.category_id);
          return (
            cat?.slug.includes('project') ||
            cat?.slug.includes('development') ||
            l.title.toLowerCase().includes('project') ||
            l.icon === 'github' ||
            l.icon === 'code' ||
            l.icon === 'cpu'
          );
        });
        lines =
          matches.length > 0
            ? matches.map((l) => ({
                text: `${categoryMap.get(l.category_id)?.name ?? 'Development'}: `,
                link: isSafeHref(l.url) ? { label: l.title, url: l.url } : undefined,
              }))
            : [{ text: 'No project links found yet.' }];
        break;
      }

      default:
        lines = [
          {
            text: `Command not found: "${trimmed}". Type "help" for available commands.`,
          },
        ];
    }

    setHistory((prev) => [
      ...prev.slice(-7),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        command: trimmed,
        lines,
      },
    ]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' && cmdHistory.length > 0) {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <section
      aria-labelledby="command-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel-subtle)] px-5 py-6 sm:px-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="command-heading" className="font-mono text-xs font-medium text-[var(--text-secondary)]">
          Optional terminal prompt
        </h2>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {AVAILABLE_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="font-mono text-xs text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {history.length > 0 && (
        <div
          aria-live="polite"
          className="mt-4 max-h-60 space-y-3 overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5 font-mono text-xs"
        >
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <p className="text-[var(--accent)]">
                {PROFILE.promptHost}{' '}
                <span className="text-[var(--text-primary)]">{entry.command}</span>
              </p>
              <div className="space-y-1 pl-2 text-[var(--text-secondary)]">
                {entry.lines.map((line, i) => (
                  <p key={`${entry.id}-${i}`} className="whitespace-pre-wrap break-words leading-relaxed">
                    <span>{line.text}</span>
                    {line.link && (
                      <a
                        href={line.link.url}
                        target={isMailtoUrl(line.link.url) ? undefined : '_blank'}
                        rel={isMailtoUrl(line.link.url) ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-0.5 text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
                      >
                        {line.link.label}
                        {!isMailtoUrl(line.link.url) && (
                          <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                        )}
                      </a>
                    )}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-3.5 flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2 focus-within:border-[var(--accent)]">
        <label htmlFor="terminal-command-input" className="shrink-0 font-mono text-xs text-[var(--accent)] select-none">
          {PROFILE.promptHost}
        </label>
        <input
          id="terminal-command-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type help, links, projects..."
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)] whitespace-nowrap"
        >
          Run
        </button>
      </form>
    </section>
  );
}
