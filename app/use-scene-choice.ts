"use client";

import { useSyncExternalStore } from "react";
import { themeOptions } from "./themes";

const changeEvent = "portfolio:scene";

function subscribe(refresh: () => void) {
  window.addEventListener(changeEvent, refresh);
  return () => window.removeEventListener(changeEvent, refresh);
}

function currentScene() {
  return document.documentElement.dataset.scene || themeOptions[0];
}

export function updateSharedUrl() {
  const url = new URL(location.href);
  if (!url.searchParams.has("scene") && !url.searchParams.has("sky")) return;
  const { scene, sky } = document.documentElement.dataset;
  url.searchParams.set("scene", scene || "coder");
  url.searchParams.set("sky", sky || "day");
  history.replaceState(null, "", url);
}
function apply(scene: string) {
  if (!themeOptions.includes(scene)) return;
  document.documentElement.dataset.scene = scene;
  try {
    localStorage.scene = scene;
  } catch {
    // Storage can be disabled. The current page still uses the chosen scene.
  }
  updateSharedUrl();
  window.dispatchEvent(new Event(changeEvent));
}

export function transition(update: () => void) {
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    const change = document.startViewTransition(update);
    // A resize or a second choice can interrupt the animation.
    void change.ready.catch(() => {});
  } else update();
}
function select(scene: string) {
  if (scene === currentScene()) return;
  if (window.scrollY < window.innerHeight / 2) transition(() => apply(scene));
  else apply(scene);
}

export function useSceneChoice() {
  const active = useSyncExternalStore(
    subscribe,
    currentScene,
    () => themeOptions[0],
  );
  return [active, select] as const;
}
