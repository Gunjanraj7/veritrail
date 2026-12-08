"use client";

import { useCallback, useSyncExternalStore } from "react";

import { people, personaByRole } from "./people";
import { useDemoStore } from "./store";
import type { DemoData, Person } from "./types";
import { useHydrated } from "./use-hydrated";

/** The demo data once it has loaded in the browser; null until then. */
export function useDemoData(): DemoData | null {
  const hydrated = useHydrated();
  const data = useDemoStore((state) => state.data);
  return hydrated ? data : null;
}

/** Who you're acting as: the persona for the current "View as" role. */
export function usePersona(): Person {
  const role = useDemoStore((state) => state.role);
  return people[personaByRole[role]];
}

/**
 * Whether a CSS media query matches, kept in sync as the window resizes.
 * False during server rendering and hydration, so the first render matches
 * the server's HTML.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Below 768px the prototype is read-only (SPEC §6b): the record form, the
 * diff and the signature dialog are built for a laptop. Matches Tailwind's
 * `md` breakpoint, so CSS and logic switch at the same width.
 */
export function useIsCompact(): boolean {
  return useMediaQuery("(max-width: 47.999rem)");
}
