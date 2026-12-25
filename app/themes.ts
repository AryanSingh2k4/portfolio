import type { CSSProperties } from "react";
export const themeOptions = [
  "coder",
  "knight",
  "ronin",
  "alchemist",
  "temple",
  "beacon",
  "orbit",
  "winterfell",
];

export function thumbnail(name: string) {
  return {
    "--day-print": "url(/" + name + "-thumb.webp)",
    "--night-print": "url(/" + name + "-night-thumb.webp)",
    "--day-print-set":
      'image-set(url("/' +
      name +
      '-thumb.avif") type("image/avif"), url("/' +
      name +
      '-thumb.webp") type("image/webp"))',
    "--night-print-set":
      'image-set(url("/' +
      name +
      '-night-thumb.avif") type("image/avif"), url("/' +
      name +
      '-night-thumb.webp") type("image/webp"))',
  } as CSSProperties;
}
