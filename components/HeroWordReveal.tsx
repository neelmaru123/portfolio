import { Fragment } from "react";

interface HeroWordRevealProps {
  text: string;
  emphasis?: string;
}

export function HeroWordReveal({ text, emphasis }: HeroWordRevealProps) {
  const emphasisLower = emphasis?.toLowerCase();

  let prefix = text;
  let emphasisPart = "";
  let suffix = "";

  if (emphasisLower) {
    const idx = text.toLowerCase().indexOf(emphasisLower);
    if (idx !== -1) {
      prefix = text.slice(0, idx);
      emphasisPart = text.slice(idx, idx + emphasis!.length);
      suffix = text.slice(idx + emphasis!.length);
    }
  }

  const tokens: Array<{ word: string; italic: boolean }> = [];
  const pushWords = (chunk: string, italic: boolean) => {
    for (const word of chunk.trim().split(/\s+/).filter(Boolean)) {
      tokens.push({ word, italic });
    }
  };

  pushWords(prefix, false);
  if (emphasisPart) pushWords(emphasisPart, true);
  pushWords(suffix, false);

  const staggerMs = Math.min(42, Math.floor(420 / Math.max(tokens.length, 1)));

  return (
    <span className="block">
      {tokens.map((token, idx) => (
        <Fragment key={`${token.word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <span
              style={{ animationDelay: `${idx * staggerMs}ms` }}
              className={`hero-word-animate inline-block ${
                token.italic
                  ? "font-serif font-normal italic tracking-normal text-accent"
                  : ""
              }`}
            >
              {token.word}
            </span>
          </span>
          {idx < tokens.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
