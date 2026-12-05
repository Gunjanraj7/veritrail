// No "use client": it reports back through onDone, so only client components
// render it (see segmented-control.tsx).

import { Signature as SignatureIcon } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";

import { Alert } from "@/components/ui/alert";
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
import { Input } from "@/components/ui/input";
import { methods } from "@/lib/methods";
import { currentVersion, formatResult, specStatus } from "@/lib/records";
import { useDemoStore } from "@/lib/store";
import type { LabRecord } from "@/lib/types";
import { usePersona } from "@/lib/use-demo";
import { SIGNATURE_MEANING } from "@/lib/workflow";

type SignatureDialogProps = {
  record: LabRecord;
  /** Called with a confirmation message once the record is signed. */
  onDone: (message: string) => void;
};

type Errors = { reason?: string; password?: string; form?: string };

/**
 * The e-signature, in three parts, each with a job:
 * 1. Meaning: says in plain words what the signer is attesting to, before
 *    asking for anything.
 * 2. Reason: why they're signing, kept with the signature.
 * 3. Password: re-authentication, proving the person signing is the person
 *    logged in, not a colleague at an unlocked screen. (Mocked here.)
 */
export function SignatureDialog({ record, onDone }: SignatureDialogProps) {
  const approveRecord = useDemoStore((state) => state.approveRecord);
  const persona = usePersona();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const reasonField = useRef<HTMLInputElement>(null);
  const passwordField = useRef<HTMLInputElement>(null);

  const { version, fields } = currentVersion(record);
  const outOfSpec = specStatus(fields) === "out-of-spec";

  function handleOpenChange(next: boolean) {
    // Start clean each time, and never keep the password around.
    setReason("");
    setPassword("");
    setErrors({});
    setOpen(next);
  }

  function clearError(key: "reason" | "password") {
    setErrors((previous) =>
      previous[key] ? { ...previous, [key]: undefined } : previous,
    );
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (!reason.trim())
      next.reason = "Give a reason, for example “Verified against raw data”.";
    if (!password)
      next.password =
        "Re-enter your password to sign. In this demo, any text works.";
    setErrors(next);
    if (next.reason || next.password) {
      (next.reason ? reasonField : passwordField).current?.focus();
      return;
    }

    const result = approveRecord(record.id, reason);
    if (!result.ok) {
      setErrors({ form: result.error });
      return;
    }
    handleOpenChange(false);
    onDone(
      `${record.id} v${version} approved. Your signature is on the record and in the audit trail.`,
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <SignatureIcon aria-hidden="true" />
          Approve and sign…
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form noValidate onSubmit={handleSubmit} className="flex flex-col">
          <DialogHeader>
            <DialogTitle>
              Approve and sign {record.id} v{version}
            </DialogTitle>
            <DialogDescription>
              An electronic signature counts like a handwritten one. Read what
              it means before you sign.
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-5">
            <div className="rounded-md border border-line bg-surface-muted p-4">
              <p className="type-eyebrow text-muted">By signing, you state</p>
              <p className="mt-2 type-h4">“{SIGNATURE_MEANING}.”</p>
              <p className="mt-2 type-body-sm text-muted">
                Signing as{" "}
                <span className="font-medium text-ink">{persona.fullName}</span>{" "}
                ({persona.title}). The signature is tied to v{version} exactly
                as it is now: if anyone changes it later, the signature stops
                matching.
              </p>
            </div>

            {outOfSpec && (
              <Alert tone="warning" title="This result is out of specification">
                {formatResult(fields)} is outside{" "}
                {methods[fields.methodId].spec.label}. Approving confirms the
                record was reviewed and is accurate, not that the batch passed.
              </Alert>
            )}

            <Field
              label="Reason for signing"
              hint="Kept with your signature and shown in the audit trail."
              error={errors.reason}
              required
            >
              <Input
                ref={reasonField}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  // Once fixed, the error shouldn't linger until the next try.
                  if (e.target.value.trim()) clearError("reason");
                }}
                placeholder="e.g. Verified against raw data"
                autoComplete="off"
              />
            </Field>
            <Field
              label="Password"
              hint="Re-entering your password proves it’s you signing. Demo only: any text works, and nothing is saved."
              error={errors.password}
              required
            >
              <Input
                ref={passwordField}
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (e.target.value) clearError("password");
                }}
                autoComplete="off"
              />
            </Field>

            {errors.form && (
              <Alert tone="danger" role="alert">
                {errors.form}
              </Alert>
            )}
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">
              <SignatureIcon aria-hidden="true" />
              Sign and approve
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
