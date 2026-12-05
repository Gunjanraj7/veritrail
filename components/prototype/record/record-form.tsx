import { Save, Send, TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type SubmitEvent } from "react";
import { flushSync } from "react-dom";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { methodIds, methods } from "@/lib/methods";
import {
  currentVersion,
  fieldLabels,
  OBSERVATIONS_MAX_LENGTH,
  recordFields,
  specStatus,
  validateFields,
} from "@/lib/records";
import { useDemoStore } from "@/lib/store";
import { formatTime } from "@/lib/time";
import type { LabRecord, RecordField, RecordFields } from "@/lib/types";

/** The result is typed as text, so "7." or "abc" can be shown back and explained. */
type FormValues = Omit<RecordFields, "result"> & { result: string };
type ErrorKey = RecordField | "changeReason";
type FormErrors = Partial<Record<ErrorKey, string>>;

const errorOrder: readonly ErrorKey[] = [...recordFields, "changeReason"];
const errorLabels: Record<ErrorKey, string> = {
  ...fieldLabels,
  changeReason: "Reason for change",
};

const NUMBER = /^\d+(\.\d+)?$/;

/** A number, null for empty, or undefined if the text isn't a number. */
function parseResult(text: string): number | null | undefined {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return NUMBER.test(trimmed) ? Number(trimmed) : undefined;
}

/**
 * The scientist's form. Errors appear when you leave a field (not while you
 * type into it for the first time), and all at once on Submit, when an error
 * summary takes focus and links to each field.
 */
export function RecordForm({ record }: { record: LabRecord }) {
  const router = useRouter();
  const saveDraft = useDemoStore((state) => state.saveDraft);
  const submitRecord = useDemoStore((state) => state.submitRecord);

  const current = currentVersion(record);
  // A submitted version is locked, so editing it starts the next one.
  const startsNewVersion = current.submittedAt !== null;
  const targetVersion = startsNewVersion
    ? current.version + 1
    : current.version;
  const needsReason = targetVersion > 1;

  const [values, setValues] = useState<FormValues>(() => ({
    ...current.fields,
    result: current.fields.result === null ? "" : String(current.fields.result),
  }));
  const [changeReason, setChangeReason] = useState("");
  const [touched, setTouched] = useState<Partial<Record<ErrorKey, true>>>({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [formError, setFormError] = useState<string>();
  const [savedMessage, setSavedMessage] = useState("");
  const summary = useRef<HTMLDivElement>(null);
  const idPrefix = useId();
  const idFor = (key: ErrorKey) => `${idPrefix}-${key}`;

  const method = methods[values.methodId];
  const parsedResult = parseResult(values.result);
  const fields: RecordFields = { ...values, result: parsedResult ?? null };
  const errors: FormErrors = { ...validateFields(fields) };
  if (parsedResult === undefined)
    errors.result = "Enter a number, for example 86 or 7.02.";
  if (needsReason && !changeReason.trim())
    errors.changeReason = "Say what you changed and why.";
  const errorList = errorOrder.flatMap((key) => {
    const message = errors[key];
    return message ? [{ key, message }] : [];
  });
  const shown = (key: ErrorKey) =>
    showAllErrors || touched[key] ? errors[key] : undefined;
  const outOfSpec = !errors.result && specStatus(fields) === "out-of-spec";

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((previous) => {
      const next = { ...previous, [key]: value };
      // Each method has its own instruments: drop one that no longer fits.
      if (!methods[next.methodId].instruments.includes(next.instrument))
        next.instrument = "";
      return next;
    });
    setSavedMessage("");
    setFormError(undefined);
  }

  function touch(key: ErrorKey) {
    setTouched((previous) =>
      previous[key] ? previous : { ...previous, [key]: true },
    );
  }

  /** Render the summary now, then move focus to it, so it's read out first. */
  function showSummary(change: () => void) {
    flushSync(change);
    summary.current?.focus();
  }

  function focusField(key: ErrorKey) {
    document.getElementById(idFor(key))?.focus();
  }

  function handleSaveDraft() {
    // Drafts can be incomplete, but a result has to be a number or empty.
    if (parsedResult === undefined) {
      touch("result");
      focusField("result");
      return;
    }
    const result = saveDraft(record.id, fields);
    if (!result.ok) {
      showSummary(() => setFormError(result.error));
      return;
    }
    setFormError(undefined);
    setSavedMessage(
      `Draft saved at ${formatTime(new Date().toISOString())}. Saving a draft isn’t audited; submitting is.`,
    );
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (errorList.length > 0) {
      showSummary(() => {
        setShowAllErrors(true);
        setFormError(undefined);
      });
      return;
    }
    const result = submitRecord(
      record.id,
      fields,
      needsReason ? changeReason : null,
    );
    if (!result.ok) {
      showSummary(() => setFormError(result.error));
      return;
    }
    router.push(`/app/queue?submitted=${record.id}`);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="edit-heading"
      className="flex flex-col gap-6"
    >
      <div>
        <h2 id="edit-heading" className="type-h3">
          {startsNewVersion
            ? `Edit as v${targetVersion}`
            : `Edit the v${targetVersion} draft`}
        </h2>
        <p className="mt-1 max-w-2xl type-body-sm text-muted">
          {startsNewVersion
            ? `Your edits start v${targetVersion}. v${current.version} stays exactly as it was submitted, so the reviewer can compare the two.`
            : "Fields marked * are needed to submit. You can save a draft at any time."}
        </p>
      </div>

      {/* Focused after a failed submit, so screen readers start here. */}
      <div
        ref={summary}
        tabIndex={-1}
        className="flex flex-col gap-3 rounded-lg empty:hidden"
      >
        {showAllErrors && errorList.length > 0 && (
          <Alert
            tone="danger"
            title={`Fix ${errorList.length} ${errorList.length === 1 ? "problem" : "problems"} before submitting`}
          >
            <ul className="list-disc pl-5">
              {errorList.map(({ key, message }) => (
                <li key={key}>
                  <a
                    href={`#${idFor(key)}`}
                    onClick={(event) => {
                      event.preventDefault();
                      focusField(key);
                    }}
                    className="underline underline-offset-2"
                  >
                    {errorLabels[key]}: {message}
                  </a>
                </li>
              ))}
            </ul>
          </Alert>
        )}
        {formError && <Alert tone="danger">{formError}</Alert>}
      </div>

      <div className="grid gap-5 rounded-lg border border-line bg-surface p-6 md:grid-cols-2">
        <Field
          id={idFor("methodId")}
          label="Test method"
          required
          error={shown("methodId")}
        >
          <Select
            value={values.methodId}
            onChange={(e) => {
              const methodId = methodIds.find((id) => id === e.target.value);
              if (methodId) update("methodId", methodId);
            }}
            onBlur={() => touch("methodId")}
          >
            {methodIds.map((id) => (
              <option key={id} value={id}>
                {methods[id].name} ({methods[id].code})
              </option>
            ))}
          </Select>
        </Field>
        <Field
          id={idFor("instrument")}
          label="Instrument"
          hint={`Qualified for ${method.name}: ${method.instruments.join(", ")}`}
          required
          error={shown("instrument")}
        >
          <Select
            value={values.instrument}
            onChange={(e) => update("instrument", e.target.value)}
            onBlur={() => touch("instrument")}
          >
            <option value="">Choose an instrument</option>
            {method.instruments.map((instrument) => (
              <option key={instrument} value={instrument}>
                {instrument}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          id={idFor("batch")}
          label="Batch"
          hint="BN- followed by 4 digits, for example BN-2291"
          required
          error={shown("batch")}
        >
          <Input
            value={values.batch}
            onChange={(e) => update("batch", e.target.value)}
            onBlur={() => touch("batch")}
            autoComplete="off"
            spellCheck={false}
          />
        </Field>
        <Field
          id={idFor("sampleId")}
          label="Sample ID"
          hint="For example S-2291-03"
          required
          error={shown("sampleId")}
        >
          <Input
            value={values.sampleId}
            onChange={(e) => update("sampleId", e.target.value)}
            onBlur={() => touch("sampleId")}
            autoComplete="off"
            spellCheck={false}
          />
        </Field>
        <div className="flex flex-col gap-1.5">
          <Field
            id={idFor("result")}
            label={`Result (${method.unit || "pH"})`}
            hint={`Specification: ${method.spec.label}. ${
              method.decimals === 0
                ? "Whole numbers only."
                : `Up to ${method.decimals} decimal places.`
            }`}
            required
            error={shown("result")}
          >
            <Input
              inputMode="decimal"
              value={values.result}
              onChange={(e) => update("result", e.target.value)}
              onBlur={() => touch("result")}
              autoComplete="off"
            />
          </Field>
          {/* A warning, not an error: a failing result must be recordable. */}
          <div aria-live="polite">
            {outOfSpec && (
              <p className="flex items-center gap-1.5 type-caption font-medium text-warning">
                <TriangleAlert
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />
                Out of specification. You can still submit: the reviewer will
                see this flag.
              </p>
            )}
          </div>
        </div>
        <Field
          id={idFor("observations")}
          label="Observations"
          hint={`${values.observations.length.toLocaleString("en-GB")} of ${OBSERVATIONS_MAX_LENGTH.toLocaleString("en-GB")} characters. Note anything a reviewer needs to trust the result.`}
          error={shown("observations")}
          className="md:col-span-2"
        >
          <Textarea
            rows={5}
            value={values.observations}
            onChange={(e) => update("observations", e.target.value)}
            onBlur={() => touch("observations")}
          />
        </Field>
        {needsReason && (
          <Field
            id={idFor("changeReason")}
            label={`Reason for change (v${targetVersion})`}
            hint="The reviewer sees this next to your changes, and it’s kept in the audit trail."
            required
            error={shown("changeReason")}
            className="md:col-span-2"
          >
            <Textarea
              rows={3}
              value={changeReason}
              onChange={(e) => {
                setChangeReason(e.target.value);
                setFormError(undefined);
              }}
              onBlur={() => touch("changeReason")}
              placeholder="e.g. Corrected the instrument ID to match the raw data"
            />
          </Field>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">
          <Send aria-hidden="true" />
          Submit for review
        </Button>
        <Button variant="secondary" onClick={handleSaveDraft}>
          <Save aria-hidden="true" />
          Save draft
        </Button>
        <p role="status" className="type-body-sm text-muted">
          {savedMessage}
        </p>
      </div>
    </form>
  );
}
