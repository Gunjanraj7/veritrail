"use client";

import { ClipboardCheck, FlaskConical, ScrollText } from "lucide-react";
import { useState } from "react";

import {
  SegmentedControl,
  type SegmentedOption,
} from "@/components/ui/segmented-control";

type DemoRole = "scientist" | "reviewer" | "auditor";

const options: SegmentedOption<DemoRole>[] = [
  { value: "scientist", label: "Scientist", icon: FlaskConical },
  { value: "reviewer", label: "Reviewer", icon: ClipboardCheck },
  { value: "auditor", label: "Auditor", icon: ScrollText },
];

// Local state only: unlike the prototype's switcher, this doesn't change the demo.
export function SegmentedControlDemo() {
  const [role, setRole] = useState<DemoRole>("reviewer");
  return (
    <SegmentedControl
      label="View as"
      options={options}
      value={role}
      onValueChange={setRole}
    />
  );
}
