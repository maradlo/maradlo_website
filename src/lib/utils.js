import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Slovak typography: one-letter words (a, i, k, o, s, u, v, z) never end a line.
// Repeats until stable so pairs like "a o" are both glued to the next word.
const ONE_LETTER = /(^|\s)([aAiIkKoOsSuUvVzZ]) /g;

export function sk(text) {
  let previous;
  do {
    previous = text;
    text = text.replace(ONE_LETTER, "$1$2 ");
  } while (text !== previous);
  return text;
}
