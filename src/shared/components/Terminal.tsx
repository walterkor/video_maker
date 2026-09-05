import { interpolate, useCurrentFrame } from "remotion";
import { mono, sans } from "../fonts";
import { colors, radius, shadow } from "../theme";

export type TermLine = {
  kind: "cmd" | "out" | "ok" | "err" | "dim";
  text: string;
  at: number; // frame (relative to the parent Sequence) when the line appears
  typing?: number; // frames it takes to type out a "cmd" line
  prompt?: string;
};

const COLORS: Record<TermLine["kind"], string> = {
  cmd: colors.text,
  out: colors.textSecondary,
  ok: colors.success,
  err: colors.danger,
  dim: colors.textDim,
};

// OS chrome colours are depictions of the real UI, not palette tokens.
const MAC_LIGHTS = ["#ff5f57", "#febc2e", "#28c840"];
const WIN = { body: "#0c0c0c", bar: "#1f1f1f", text: "#d4d4d4", glyph: "#a3a3a3" };

// Code block: inset black body, elevated title bar, hairline border.
export const Terminal: React.FC<{
  title: string;
  lines: TermLine[];
  width: number;
  height: number;
  fontSize?: number;
  chrome?: "mac" | "windows";
}> = ({ title, lines, width, height, fontSize = 30, chrome = "mac" }) => {
  const frame = useCurrentFrame();
  const visible = lines.filter((l) => frame >= l.at);
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  const cursor = (
    <span
      style={{
        display: "inline-block",
        width: fontSize * 0.55,
        height: fontSize * 1.1,
        backgroundColor: colors.textSecondary,
        verticalAlign: "text-bottom",
        marginLeft: 3,
        opacity: cursorOn ? 1 : 0,
      }}
    />
  );

  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius.lg,
        backgroundColor: chrome === "windows" ? WIN.body : colors.bgMuted,
        border: `1px solid ${colors.border}`,
        boxShadow: shadow.elevated,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {chrome === "windows" ? (
        <div
          style={{
            height: 52,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            backgroundColor: WIN.bar,
            fontFamily: sans,
            fontSize: 24,
            color: WIN.text,
          }}
        >
          <span>{title}</span>
          <span style={{ fontFamily: mono, fontSize: 22, letterSpacing: 14, color: WIN.glyph }}>
            ─ ☐ ✕
          </span>
        </div>
      ) : (
        <div
          style={{
            height: 52,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            backgroundColor: colors.surfaceElevated,
            borderBottom: `1px solid ${colors.borderSoft}`,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {MAC_LIGHTS.map((c) => (
              <div key={c} style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: c }} />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: sans,
              fontSize: 24,
              fontWeight: 500,
              color: colors.textMuted,
            }}
          >
            {title}
          </div>
        </div>
      )}
      <div
        style={{
          padding: "22px 32px",
          fontFamily: mono,
          fontSize,
          lineHeight: 1.7,
          color: colors.textSecondary,
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }}
      >
        {visible.length === 0 ? <div>{cursor}</div> : null}
        {visible.map((l, i) => {
          const isLast = i === visible.length - 1;
          const chars =
            l.kind === "cmd" && l.typing
              ? Math.floor(
                  interpolate(frame, [l.at, l.at + l.typing], [0, l.text.length], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                )
              : l.text.length;
          return (
            <div key={i} style={{ color: COLORS[l.kind] }}>
              {l.kind === "cmd" ? (
                <span style={{ color: colors.accent, fontWeight: 600 }}>{l.prompt ?? "$ "}</span>
              ) : null}
              {l.text.slice(0, chars)}
              {isLast ? cursor : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
