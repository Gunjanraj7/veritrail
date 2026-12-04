"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useDemoStore } from "@/lib/store";

export function ResetDemoDialog({ disabled = false }: { disabled?: boolean }) {
  const resetDemo = useDemoStore((state) => state.resetDemo);
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  function handleOpenChange(next: boolean) {
    // Empty the live region on open, so a second reset is announced again.
    if (next) setAnnouncement("");
    setOpen(next);
  }

  function handleReset() {
    resetDemo();
    setOpen(false);
    // Focus goes back to the trigger on close, which says nothing about
    // whether the reset happened; this tells screen-reader users it did.
    setAnnouncement("Demo data reset to its starting state.");
  }

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button variant="secondary" size="sm" disabled={disabled}>
            <RotateCcw aria-hidden="true" />
            Reset demo data
          </Button>
        </DialogTrigger>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Reset demo data?</DialogTitle>
            <DialogDescription>
              Every record and audit event goes back to the starting set, and
              the changes you made in this browser are cleared. This can’t be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6">
            {/* First in the DOM, so focus starts on the safe choice. */}
            <DialogClose asChild>
              <Button variant="secondary">Keep my changes</Button>
            </DialogClose>
            <Button variant="danger" onClick={handleReset}>
              Reset demo data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
