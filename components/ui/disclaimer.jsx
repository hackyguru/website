import { Info } from 'lucide-react';

// Matches a markdown blockquote that is just "Disclaimer" (uses the default
// text below) or opens with "Disclaimer:" followed by custom text.
export const DISCLAIMER_RE = /^\s*disclaimer\s*(?::\s*|$)/i;

// The standard disclaimer shown on every article that has a "> Disclaimer" line.
export const DEFAULT_DISCLAIMER =
  "The views here are my own and do not represent my employer or any organization I'm affiliated with. This is not financial, legal or professional advice. Information is accurate to the best of my knowledge at the time of writing and may change. Links to third-party projects or resources are not endorsements. If you spot a mistake, reach out and I'll correct it.";

// Collects the plain text of a hast node so a blockquote can be checked for
// the disclaimer prefix.
export function hastText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children || []).map(hastText).join('');
}

// Rendered in place of a "> Disclaimer: ..." blockquote so it reads as a note
// about the article rather than part of it.
export default function Disclaimer({ text }) {
  return (
    <aside
      role="note"
      className="not-prose relative mb-10 overflow-hidden rounded-r-md border-l-2 border-amber-400/70 bg-gradient-to-r from-amber-400/[0.08] via-amber-400/[0.03] to-transparent py-4 pl-5 pr-6"
    >
      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/90">
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
        disclaimer
      </div>
      <p className="m-0 text-[15px] leading-relaxed text-zinc-300/80">{text || DEFAULT_DISCLAIMER}</p>
    </aside>
  );
}
