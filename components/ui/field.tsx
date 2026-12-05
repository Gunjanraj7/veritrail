"use client";

import { CircleAlert } from "lucide-react";
import { createContext, useContext, useId, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type FieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: true;
};

const FieldContext = createContext<FieldControlProps | null>(null);

/**
 * The props a control needs to be announced properly inside a <Field>: an id
 * for the label, the hint and error ids, and the invalid/required state.
 * Outside a Field it returns nothing, so controls also work standalone.
 */
export function useFieldControl(): Partial<FieldControlProps> {
  return useContext(FieldContext) ?? {};
}

type FieldProps = {
  /** Only when something else must point at the control, like an error summary link. */
  id?: string;
  label: string;
  hint?: string;
  /** Shown under the control with an icon, and marks the control invalid. */
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Label + control + hint + error, wired together for assistive tech. Screen
 * readers announce the label, then the error and hint, when the control is
 * focused.
 */
export function Field({
  id: idProp,
  label,
  hint,
  error,
  required = false,
  className,
  children,
}: FieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const control: FieldControlProps = {
    id,
    // Error first: it's the more urgent thing to hear.
    "aria-describedby":
      [errorId, hintId].filter(Boolean).join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
    required: required || undefined,
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="type-label text-ink">
        {label}
        {/* The control's `required` attribute is what screen readers announce */}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="type-caption text-muted">
          {hint}
        </p>
      )}
      <FieldContext value={control}>{children}</FieldContext>
      {error && (
        <p
          id={errorId}
          className="flex items-center gap-1 type-caption font-medium text-danger"
        >
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
