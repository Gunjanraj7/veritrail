"use client";

import { useEffect } from "react";

import { DEMO_STORAGE_KEY, useDemoStore } from "@/lib/store";

/**
 * Loads the saved demo data once the prototype has mounted (the store skips
 * loading during hydration; see lib/store.ts). It also reloads when another
 * tab saves, so two open tabs can't silently overwrite each other's work.
 */
export function DemoStoreLoader() {
  useEffect(() => {
    void useDemoStore.persist.rehydrate();

    // Only fires for changes made in other tabs, never for this tab's own writes.
    function handleStorage(event: StorageEvent) {
      if (event.key === DEMO_STORAGE_KEY) void useDemoStore.persist.rehydrate();
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return null;
}
