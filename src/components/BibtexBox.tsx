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
      <div class="mt-3 rounded-xl border border-rule bg-panel p-4 font-normal">
        <pre ref={code} class="overflow-x-auto font-mono text-xs leading-relaxed" tabIndex={0}>
          {bibtex}
        </pre>
        <div class="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} class="btn btn-ghost px-4 py-1.5 text-xs">
            Copy BibTeX
          </button>
          <span role="status" class="text-muted">
            {status}
          </span>
        </div>
      </div>
    </details>
  );
}
