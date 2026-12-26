import { useEffect, useState } from 'preact/hooks';

interface Props {
  tags: string[];
  total: number;
}

/**
 * Filters the server-rendered list by toggling `hidden`, so every post stays
 * in the HTML. The filters live in the URL, so /blog/?tag=linux can be shared.
 */
export default function BlogFilterBar({ tags, total }: Props) {
  const [tag, setTag] = useState('');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(total);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const wanted = params.get('tag') ?? '';
    setTag(tags.includes(wanted) ? wanted : '');
    setQuery(params.get('q') ?? '');
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const item of document.querySelectorAll<HTMLElement>('[data-post]')) {
      const itemTags: string[] = JSON.parse(item.dataset.tags!);
      const match =
        (!tag || itemTags.includes(tag)) &&
        words.every((word) => item.dataset.search!.includes(word));
      item.hidden = !match;
      if (match) count++;
    }
    setShown(count);

    const url = new URL(location.href);
    for (const [key, value] of [['tag', tag], ['q', query.trim()]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }, [ready, tag, query]);

  return (
    <div class="no-print mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      <input
        type="search"
        value={query}
        onInput={(event) => setQuery(event.currentTarget.value)}
        placeholder="Search posts"
        aria-label="Search posts"
        class="w-full rounded-full border border-rule bg-surface px-4 py-1.5 placeholder:text-muted sm:w-64"
      />
      {tags.length > 0 && (
        <div role="group" aria-label="Filter by tag" class="flex flex-wrap gap-2">
          {['', ...tags].map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={tag === value}
              onClick={() => setTag(value)}
              class="rounded-full border border-rule bg-surface px-3.5 py-1.5 transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {value || 'All'}
            </button>
          ))}
        </div>
      )}
      <p role="status" class="text-muted">
        {shown === 0 ? 'No posts match these filters.' : `Showing ${shown} of ${total}`}
      </p>
    </div>
  );
}
