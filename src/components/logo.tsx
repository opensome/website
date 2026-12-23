import { LETTER_PATHS, type LetterKey } from "@/lib/logo-data";

const LETTERS = Object.keys(LETTER_PATHS) as LetterKey[];

/** Each letter's quarter of the logo's 200 x 200 box. */
const QUARTERS: Record<LetterKey, string> = {
  S: "0 0 98 98",
  O: "102 0 98 98",
  M: "0 102 98 98",
  E: "102 102 98 98",
};

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="currentColor" aria-hidden="true" className={className}>
      {LETTERS.map((letter) => (
        <path key={letter} fillRule="evenodd" d={LETTER_PATHS[letter]} />
      ))}
    </svg>
  );
}

export function LogoLetter({ letter, className }: { letter: LetterKey; className?: string }) {
  return (
    <svg viewBox={QUARTERS[letter]} fill="currentColor" aria-hidden="true" className={className}>
      <path fillRule="evenodd" d={LETTER_PATHS[letter]} />
    </svg>
  );
}
