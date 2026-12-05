"use client";

import { useState, type ReactNode } from "react";

import {
  SegmentedControl,
  type SegmentedOption,
} from "@/components/ui/segmented-control";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Fidelity = "wireframe" | "final";

const fidelityOptions: readonly SegmentedOption<Fidelity>[] = [
  { value: "wireframe", label: "Wireframe" },
  { value: "final", label: "Final design" },
];

export type MorphScreen = {
  id: string;
  label: string;
  /** The mockup, rendered on the server and passed in as-is. */
  mock: ReactNode;
  /** What the wireframe settled. */
  wireframeNote: string;
  /** What the final design added on top. */
  finalNote: string;
};

/**
 * The same screen as a wireframe or as the final design. Both are one piece
 * of markup: this only flips data-fidelity, and CSS does the morph. It opens
 * on the wireframe, so the first switch shows what design added. The notes
 * say the same in words, for anyone who can't see the pictures.
 */
export function WireframeMorph({
  screens,
}: {
  screens: readonly MorphScreen[];
}) {
  const [fidelity, setFidelity] = useState<Fidelity>("wireframe");

  return (
    <Tabs defaultValue={screens[0].id}>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <TabsList aria-label="Screen" className="min-w-max flex-1">
          {screens.map((screen) => (
            <TabsTrigger key={screen.id} value={screen.id}>
              {screen.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <SegmentedControl
          label="Show"
          options={fidelityOptions}
          value={fidelity}
          onValueChange={setFidelity}
        />
      </div>
      {screens.map((screen) => (
        <TabsContent
          key={screen.id}
          value={screen.id}
          className="flex flex-col gap-8 pt-4"
        >
          <div data-fidelity={fidelity}>{screen.mock}</div>
          <dl className="grid gap-6 type-body-sm md:grid-cols-2 md:gap-10">
            <div>
              <dt className="type-label">The wireframe settled</dt>
              <dd className="mt-1 text-muted">{screen.wireframeNote}</dd>
            </div>
            <div>
              <dt className="type-label">The final design added</dt>
              <dd className="mt-1 text-muted">{screen.finalNote}</dd>
            </div>
          </dl>
        </TabsContent>
      ))}
    </Tabs>
  );
}
