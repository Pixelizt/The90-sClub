import Link from "next/link";
import type { ReactNode } from "react";

import type { PostBlock } from "@/lib/posts";

/** Renders **bold** and [label](/path) inside a line of post text. */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      parts.push(
        <strong key={key++} className="font-semibold text-ink">
          {match[1]}
        </strong>,
      );
    } else {
      parts.push(
        <Link key={key++} href={match[3]} className="text-ink underline decoration-gold underline-offset-4 hover:text-gold-ink">
          {match[2]}
        </Link>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function PostBody({ blocks }: { blocks: readonly PostBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} className="lux-h3 pt-6 text-ink">
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={index} className="prose-body text-ink-soft">
                {inline(block.text)}
              </p>
            );
          case "ul":
            return (
              <ul key={index} className="prose-body list-disc space-y-2 pl-6 text-ink-soft marker:text-gold">
                {block.items.map((item) => (
                  <li key={item}>{inline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="prose-body list-decimal space-y-2 pl-6 text-ink-soft marker:text-gold-ink">
                {block.items.map((item) => (
                  <li key={item}>{inline(item)}</li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={index} className="overflow-x-auto">
                <table className="w-full min-w-[32rem] border-collapse text-start text-[0.95rem]">
                  <thead>
                    <tr className="bg-gold text-ink">
                      {block.head.map((cell) => (
                        <th key={cell} scope="col" className="border border-gold-shadow px-3.5 py-3 font-heading text-[1.15rem] font-semibold">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={row.join("|")} className={`align-top ${rowIndex % 2 === 1 ? "bg-ivory" : "bg-transparent"}`}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="border border-gold/40 px-3.5 py-3 leading-6 text-ink-soft">
                            {inline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
