import { useEffect, useState } from 'preact/hooks';

interface Props {
  types: { value: string; label: string }[];
  years: number[];
  total: number;
}

/**
 * Filters the server-rendered list by toggling `hidden`, so every publication
 * stays in the HTML for crawlers and for visitors without JavaScript.
 */
export default function PublicationFilter({ types, years, total }: Props) {
  const [type, setType] = useState('all');
  const [year, setYear] = useState('all');
  const [shown, setShown] = useState(total);

  useEffect(() => {
    let count = 0;
    for (const group of document.querySelectorAll<HTMLElement>('[data-year-group]')) {
      let visible = 0;
      for (const item of group.querySelectorAll<HTMLElement>('[data-publication]')) {
        const match =
          (type === 'all' || item.dataset.type === type) &&
          (year === 'all' || group.dataset.yearGroup === year);
        item.hidden = !match;
        if (match) visible++;
      }
      group.hidden = visible === 0;
      count += visible;
    }
    setShown(count);
  }, [type, year]);

  // A theme link must still reach its publication when a filter hides it.
  useEffect(() => {
    function reveal(event: MouseEvent) {
      const link = (event.target as Element).closest?.('a[href^="#pub-"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href')!.slice(1));
      if (!target?.hidden) return;
      event.preventDefault();
      setType('all');
      setYear('all');
      setTimeout(() => {
        location.hash = '';
        location.hash = target.id;
      }, 50);
    }
    document.addEventListener('click', reveal);
    return () => document.removeEventListener('click', reveal);
  }, []);

  return (
    <div class="no-print mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      <div role="group" aria-label="Filter by type" class="flex flex-wrap gap-2">
        {[{ value: 'all', label: 'All' }, ...types].map((option) => (
          <button
            type="button"
            key={option.value}
            aria-pressed={type === option.value}
            onClick={() => setType(option.value)}
            class="rounded-full border border-rule bg-surface px-3.5 py-1.5 transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {option.label}
          </button>
        ))}
      </div>
      <label class="flex items-center gap-2">
        Year
        <select
          value={year}
          onChange={(event) => setYear(event.currentTarget.value)}
          class="rounded-full border border-rule bg-surface px-3 py-1.5"
        >
          <option value="all">All</option>
          {years.map((value) => (
            <option key={value} value={String(value)}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <p role="status" class="text-muted">
        {shown === 0 ? 'No publications match these filters.' : `Showing ${shown} of ${total}`}
      </p>
    </div>
  );
}
