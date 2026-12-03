"use client";

import { LoaderCircle } from "lucide-react";
import type { ComponentProps, MouseEvent } from "react";

import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and ignores clicks, without losing keyboard focus. */
  loading?: boolean;
  /** Square sizing for icon-only buttons; prefer <IconButton>. */
  iconOnly?: boolean;
};

export function Button({
  variant,
  size,
  loading = false,
  iconOnly,
  // A button inside a form never submits it by accident; submit buttons opt in.
  type = "button",
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      // aria-disabled instead of disabled while loading: a disabled button
      // drops focus, and screen-reader users would lose their place.
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? preventDefault : onClick}
      className={buttonStyles({ variant, size, iconOnly, className })}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  );
}

function preventDefault(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

type IconButtonProps = Omit<ButtonProps, "aria-label" | "iconOnly"> & {
  /** Required: with no visible text, this is the button's accessible name. */
  label: string;
};

export function IconButton({
  label,
  variant = "ghost",
  ...props
}: IconButtonProps) {
  return <Button aria-label={label} variant={variant} iconOnly {...props} />;
}
