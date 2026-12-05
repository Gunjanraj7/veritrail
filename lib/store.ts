import { create } from "zustand";
import {
  persist,
  type PersistStorage,
  type StorageValue,
} from "zustand/middleware";

import { personaByRole } from "./people";
import { createSeed } from "./seed";
import type { DemoData, PersonId, RecordFields, Role } from "./types";
import {
  approveRecord,
  requestChanges,
  saveDraft,
  submitRecord,
  type WorkflowResult,
} from "./workflow";

/** The localStorage key. Exported so other tabs' changes can be detected. */
export const DEMO_STORAGE_KEY = "veritrail-demo";

/**
 * Bump when the shape of saved data changes. A save from an older version is
 * replaced with fresh seed data instead of being half-migrated: it's demo
 * data, so a clean start beats a subtle bug.
 */
const STORAGE_VERSION = 1;

// Reviewer first, so a recruiter lands on the hero flow: diff, then sign.
const DEFAULT_ROLE: Role = "reviewer";

/** What a component gets back from an action: a message to show on failure. */
export type ActionResult = { ok: true } | { ok: false; error: string };

type DemoState = {
  /** Null until saved data has loaded (or been seeded) in the browser. */
  data: DemoData | null;
  role: Role;
  /** Whether the guided tour has been finished or skipped. */
  tourSeen: boolean;
  setRole: (role: Role) => void;
  setTourSeen: (seen: boolean) => void;
  resetDemo: () => void;
  saveDraft: (recordId: string, fields: RecordFields) => ActionResult;
  submitRecord: (
    recordId: string,
    fields: RecordFields,
    changeReason: string | null,
  ) => ActionResult;
  requestChanges: (recordId: string, comment: string) => ActionResult;
  approveRecord: (recordId: string, reason: string) => ActionResult;
};

type SavedState = Pick<DemoState, "data" | "role" | "tourSeen">;

type Actor = { actorId: PersonId; at: string };

/**
 * localStorage, made safe: unreadable JSON counts as no save, and a failed
 * write (storage full, or blocked in some private modes) keeps the demo
 * working in memory instead of crashing it. It only touches localStorage
 * when called, so importing this module during server rendering is fine.
 */
const storage: PersistStorage<SavedState> = {
  getItem: (name) => {
    try {
      const raw = window.localStorage.getItem(name);
      // Trusted as SavedState: the saved version number guards its shape.
      return raw ? (JSON.parse(raw) as StorageValue<SavedState>) : null;
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, JSON.stringify(value));
    } catch {
      // Nothing to do: the in-memory state is still correct.
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      // Same as above.
    }
  },
};

/**
 * One store per browser tab. On the server this module is shared by every
 * request, which is only safe because nothing writes to it there: loading
 * saved data and all actions happen in the browser.
 */
export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => {
      /** Runs a workflow step as the current persona, at the current time. */
      const run = (
        step: (data: DemoData, actor: Actor) => WorkflowResult,
      ): ActionResult => {
        const { data, role } = get();
        if (!data)
          return { ok: false, error: "The demo data is still loading." };
        const result = step(data, {
          actorId: personaByRole[role],
          at: new Date().toISOString(),
        });
        if (!result.ok) return result;
        set({ data: result.data });
        return { ok: true };
      };

      return {
        data: null,
        role: DEFAULT_ROLE,
        tourSeen: false,
        setRole: (role) => set({ role }),
        setTourSeen: (tourSeen) => set({ tourSeen }),
        // The role and tour stay: resetting the data shouldn't move you to
        // another view or replay the tour. "Take the tour" replays it.
        resetDemo: () => set({ data: createSeed(new Date()) }),
        saveDraft: (recordId, fields) =>
          run((data, actor) => saveDraft(data, { recordId, fields, ...actor })),
        submitRecord: (recordId, fields, changeReason) =>
          run((data, actor) =>
            submitRecord(data, { recordId, fields, changeReason, ...actor }),
          ),
        requestChanges: (recordId, comment) =>
          run((data, actor) =>
            requestChanges(data, { recordId, comment, ...actor }),
          ),
        approveRecord: (recordId, reason) =>
          run((data, actor) =>
            approveRecord(data, { recordId, reason, ...actor }),
          ),
      };
    },
    {
      name: DEMO_STORAGE_KEY,
      version: STORAGE_VERSION,
      storage,
      // Save state, not actions. A save from before `tourSeen` existed simply
      // lacks it, and the default merge fills in false: no version bump needed.
      partialize: ({ data, role, tourSeen }) => ({ data, role, tourSeen }),
      migrate: () => ({ data: null, role: DEFAULT_ROLE, tourSeen: false }),
      /*
       * The server can't see localStorage, so if the browser loaded saved data
       * while React was hydrating, its first render wouldn't match the
       * server's HTML. Instead the store starts empty on both sides, and
       * <DemoStoreLoader> calls rehydrate() after the page has mounted.
       */
      skipHydration: true,
      // First visit, or an old save was discarded: seed before anything
      // renders the data, so "loaded" always means "has data".
      onRehydrateStorage: () => (state) => {
        if (state && !state.data) state.resetDemo();
      },
    },
  ),
);
