"use client";

import { useMemo, useSyncExternalStore } from "react";

import { parseRgb, type Rgb } from "./contrast";

const snapshots = new Map<string, string>();

/**
 * Lets the browser resolve each colour variable through a probe element, so
 * var() chains, any colour format and future theme overrides all come back
 * as plain rgb(). A missing variable falls back to transparent and is left
 * out. Cached per list, because tokens don't change while the page is open.
 */
function readColours(names: readonly string[]): string {
  const key = names.join(",");
  let snapshot = snapshots.get(key);
  if (snapshot === undefined) {
    const probe = document.createElement("span");
    document.body.append(probe);
    const colours: Record<string, string | null> = {};
    for (const name of new Set(names)) {
      probe.style.color = `var(${name}, transparent)`;
      const value = getComputedStyle(probe).color;
      colours[name] = /,\s*0\)$|\/\s*0\)$/.test(value) ? null : value;
    }
    probe.remove();
    snapshot = JSON.stringify(colours);
    snapshots.set(key, snapshot);
  }
  return snapshot;
}

const subscribe = () => () => {};
// The server can't read CSS: it renders the "not measured yet" state.
const getServerSnapshot = () => "";

/**
 * The live rgb value of each CSS colour variable (e.g. "--color-ink"), or
 * null until the page has hydrated. Pass a list defined outside the
 * component, so it's the same list on every render.
 */
export function useCssColours(
  names: readonly string[],
): ReadonlyMap<string, Rgb> | null {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => readColours(names),
    getServerSnapshot,
  );
  return useMemo(() => {
    if (!snapshot) return null;
    const map = new Map<string, Rgb>();
    for (const [name, value] of Object.entries(
      JSON.parse(snapshot) as Record<string, string | null>,
    )) {
      const rgb = value ? parseRgb(value) : null;
      if (rgb) map.set(name, rgb);
    }
    return map;
  }, [snapshot]);
}
