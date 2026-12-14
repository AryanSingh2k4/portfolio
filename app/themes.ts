import type { CSSProperties } from "react";
export const themeOptions = [
  "coder",
  "knight",
  "ronin",
  "alchemist",
  "temple",
  "beacon",
  "orbit",
];

export function thumbnail(name: string) {
  return {
    "--day-print": "url(/" + name + "-thumb.webp)",
    "--night-print": "url(/" + name + "-night-thumb.webp)",
  } as CSSProperties;
}
