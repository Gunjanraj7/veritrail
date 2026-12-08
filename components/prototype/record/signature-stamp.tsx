"use client";

import { CircleCheck, CircleAlert, ShieldCheck } from "lucide-react";
import * as m from "motion/react-m";

import { Badge } from "@/components/ui/badge";
import { people } from "@/lib/people";
import { formatDateTime } from "@/lib/time";
import type { LabRecord, Signature } from "@/lib/types";
import { isSignatureValid } from "@/lib/workflow";

/**
 * The signature as a record would print it: who signed (printed name and
 * role), when, what the signature means, why, and which exact version. The
 * fingerprint is re-checked on every render, so tampering with saved data
 * shows up here.
 *
 * `settle` plays once, right after signing: the stamp lands with a little
 * weight, like a rubber stamp, then the shield turns upright. A stamp that
 * was already there on page load doesn't move.
 */
export function SignatureStamp({
  record,
  signature,
  settle = false,
}: {
  record: LabRecord;
  signature: Signature;
  settle?: boolean;
}) {
  const signer = people[signature.signerId];
  const valid = isSignatureValid(record);

  return (
    <m.section
      aria-labelledby="signature-title"
      className="rounded-lg border-2 border-success/40 bg-surface p-5 shadow-sm"
      initial={settle ? { opacity: 0, scale: 1.06, y: -8 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <div className="flex flex-wrap items-start gap-4">
        <m.span
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-success-subtle text-success"
          initial={settle ? { scale: 0.6, rotate: -20 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 14,
            delay: 0.2,
          }}
        >
          <ShieldCheck aria-hidden="true" className="size-5" />
        </m.span>
        <div className="min-w-0 flex-1">
          <h2 id="signature-title" className="type-h4">
            Approved with an electronic signature
          </h2>
          <p className="mt-1 type-body-sm">
            <span className="text-muted">Meaning: </span>“{signature.meaning}”
          </p>
          <dl className="mt-4 grid gap-x-6 gap-y-2 type-body-sm sm:grid-cols-[max-content_1fr]">
            <dt className="text-muted">Signed by</dt>
            <dd>
              <span className="font-medium">{signer.fullName}</span> ·{" "}
              {signer.title}
            </dd>
            <dt className="text-muted">Signed at</dt>
            <dd className="type-mono">{formatDateTime(signature.signedAt)}</dd>
            <dt className="text-muted">Version signed</dt>
            <dd className="type-mono">v{signature.version}</dd>
            <dt className="text-muted">Reason</dt>
            <dd>{signature.reason}</dd>
            <dt className="text-muted">Fingerprint</dt>
            <dd className="flex flex-wrap items-center gap-2">
              <span className="type-mono">{signature.hash}</span>
              {valid ? (
                <Badge tone="success" icon={CircleCheck}>
                  Matches the record
                </Badge>
              ) : (
                <Badge tone="danger" icon={CircleAlert}>
                  Doesn’t match: the record changed after signing
                </Badge>
              )}
            </dd>
          </dl>
          <p className="mt-3 type-caption text-muted">
            The fingerprint is a demo stand-in. A real system would sign a
            cryptographic hash of the record with the signer’s private key.
          </p>
        </div>
      </div>
    </m.section>
  );
}
