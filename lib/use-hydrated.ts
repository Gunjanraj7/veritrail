"use client";

import { useSyncExternalStore } from "react";

import { useDemoStore } from "./store";

function subscribe(onChange: () => void): () => void {
  const stopStart = useDemoStore.persist.onHydrate(onChange);
  const stopFinish = useDemoStore.persist.onFinishHydration(onChange);
  return () => {
    stopStart();
    stopFinish();
  };
}

/**
 * True once saved demo data has loaded in the browser. Until then the store
 * holds its defaults (no data, Reviewer role), so anything showing saved
 * values waits for this rather than flashing the defaults first.
 *
 * During server rendering and hydration it's always false, so the browser's
 * first render matches the server's HTML.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => useDemoStore.persist.hasHydrated(),
    () => false,
  );
}
