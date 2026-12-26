import { useRef, useState } from 'preact/hooks';

interface Props {
  bibtex: string;
}

export default function BibtexBox({ bibtex }: Props) {
  const code = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(bibtex);
      setStatus('Copied');
    } catch {
      if (code.current) getSelection()?.selectAllChildren(code.current);
      setStatus('Could not copy. The text is selected, so you can copy it yourself.');
    }
  }

  return (
    <details>
      <summary>BibTeX</summary>
      <div class="mt-2 bg-panel p-4">
        <pre ref={code} class="overflow-x-auto font-mono text-xs leading-relaxed" tabIndex={0}>
          {bibtex}
        </pre>
        <button
          type="button"
          onClick={copy}
          class="mt-3 rounded-sm border border-accent px-3 py-1 text-accent hover:bg-accent hover:text-paper"
        >
          Copy BibTeX
        </button>
        <span role="status" class="ml-3 text-muted">
          {status}
        </span>
      </div>
    </details>
  );
}
