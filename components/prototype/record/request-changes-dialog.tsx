// No "use client": it reports back through onDone, so only client components
// render it (see segmented-control.tsx).

import { Undo2 } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { people } from "@/lib/people";
import { currentVersion } from "@/lib/records";
import { useDemoStore } from "@/lib/store";
import type { LabRecord } from "@/lib/types";

type RequestChangesDialogProps = {
  record: LabRecord;
  /** Called with a confirmation message once the record is sent back. */
  onDone: (message: string) => void;
};

export function RequestChangesDialog({
  record,
  onDone,
}: RequestChangesDialogProps) {
  const requestChanges = useDemoStore((state) => state.requestChanges);
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string>();
  const commentField = useRef<HTMLTextAreaElement>(null);
  const owner = people[record.ownerId];
  const { version } = currentVersion(record);

  function handleOpenChange(next: boolean) {
    if (next) {
      setComment("");
      setError(undefined);
    }
    setOpen(next);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!comment.trim()) {
      setError(`Write a comment so ${owner.name} knows what to change.`);
      commentField.current?.focus();
      return;
    }
    const result = requestChanges(record.id, comment);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setOpen(false);
    onDone(
      `${record.id} sent back to ${owner.name}. Your comment is on the record and in the audit trail.`,
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <Undo2 aria-hidden="true" />
          Request changes…
        </Button>
      </DialogTrigger>
      <DialogContent>
        {/* noValidate: our own message explains what to write, which the
            browser's generic "Please fill in this field" doesn't. */}
        <form noValidate onSubmit={handleSubmit} className="flex flex-col">
          <DialogHeader>
            <DialogTitle>
              Request changes to {record.id} v{version}
            </DialogTitle>
            <DialogDescription>
              The record goes back to {owner.name} with your comment, which is
              also kept in the audit trail.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Field
              label="Comment"
              hint="Say what needs to change and why. A specific comment saves a round trip."
              error={error}
              required
            >
              <Textarea
                ref={commentField}
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  if (error && e.target.value.trim()) setError(undefined);
                }}
                placeholder="e.g. Replicate 2 doesn’t match the raw data printout"
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Send back to {owner.name}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
