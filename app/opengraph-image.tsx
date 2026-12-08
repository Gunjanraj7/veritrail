import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import type { CSSProperties, ReactNode } from "react";

/*
 * The link preview for LinkedIn, WhatsApp, Slack and X. Built at build time
 * from code, like the page's own screen mockups: the headline as a tracked
 * change, next to the one diff the whole case study is about.
 *
 * The image renderer can't read CSS variables or woff2, so colours are the
 * primitives from globals.css written out, and the fonts are TTF copies in
 * assets/og (both SIL Open Font License; licences alongside).
 */

export const alt =
  "Veritrail. Reviewers re-read the whole record, struck out, only what changed, inserted. Beside it, a record’s changes: instrument DIS-02 changed to DIS-03, and “bath at 37.0 °C” added to the observations.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colour = {
  canvas: "#f7f8fa",
  surface: "#ffffff",
  surfaceMuted: "#f1f3f6",
  line: "#dce1e7",
  ink: "#141b24",
  muted: "#4a5563",
  accent: "#0b655e",
  onAccent: "#ffffff",
  danger: "#b42318",
  dangerSubtle: "#fcedeb",
  success: "#1f6e35",
  successSubtle: "#e7f4ec",
  warning: "#8a4b0a",
  warningSubtle: "#fdf3e2",
} as const;

const font = (file: string) => readFile(join(process.cwd(), "assets/og", file));

const removed: CSSProperties = {
  background: colour.dangerSubtle,
  color: colour.danger,
  textDecoration: "line-through",
  borderRadius: 10,
  padding: "0 12px",
};
const added: CSSProperties = {
  background: colour.successSubtle,
  color: colour.success,
  textDecoration: "underline",
  borderRadius: 10,
  padding: "0 12px",
};

function DiffRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "22px 28px",
        borderTop: `1px solid ${colour.line}`,
      }}
    >
      <div style={{ display: "flex", fontSize: 20, color: colour.muted }}>
        {label}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: "Plex Mono",
          fontSize: 28,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default async function OpenGraphImage() {
  const [inter400, inter600, plexMono500] = await Promise.all([
    font("inter-400.ttf"),
    font("inter-600.ttf"),
    font("plex-mono-500.ttf"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: colour.canvas,
        color: colour.ink,
        fontFamily: "Inter",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg width="48" height="48" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill={colour.accent} />
          <path
            d="M9.5 10.5 16 22l6.5-11.5"
            fill="none"
            stroke={colour.onAccent}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>
          Veritrail
        </div>
        <div
          style={{
            display: "flex",
            marginLeft: "auto",
            fontSize: 24,
            color: colour.muted,
          }}
        >
          UX case study and interactive prototype
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            fontSize: 66,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
          }}
        >
          <div style={{ display: "flex" }}>Reviewers re-read</div>
          <div style={{ display: "flex" }}>
            <span style={removed}>the whole record</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <span style={added}>only what changed</span>
            <span>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 400,
            background: colour.surface,
            border: `1px solid ${colour.line}`,
            borderRadius: 16,
            boxShadow: "0 24px 48px -12px rgb(20 27 36 / 0.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 28px",
              background: colour.surfaceMuted,
              borderRadius: "16px 16px 0 0",
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Plex Mono",
                fontSize: 22,
              }}
            >
              VT-0142 · v3
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                fontWeight: 600,
                color: colour.warning,
                background: colour.warningSubtle,
                border: `1px solid ${colour.warning}`,
                borderRadius: 6,
                padding: "4px 10px",
              }}
            >
              Awaiting review
            </div>
          </div>
          <DiffRow label="Instrument">
            <span style={{ ...removed, borderRadius: 6, padding: "0 6px" }}>
              DIS-02
            </span>
            <span style={{ ...added, borderRadius: 6, padding: "0 6px" }}>
              DIS-03
            </span>
          </DiffRow>
          <DiffRow label="Observations">
            <span style={{ color: colour.muted }}>…</span>
            <span style={{ ...added, borderRadius: 6, padding: "0 6px" }}>
              bath at 37.0 °C
            </span>
          </DiffRow>
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 26, color: colour.muted }}>
        Change diffs, e-signatures and a readable audit trail for regulated
        labs.
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
        { name: "Plex Mono", data: plexMono500, weight: 500, style: "normal" },
      ],
    },
  );
}
