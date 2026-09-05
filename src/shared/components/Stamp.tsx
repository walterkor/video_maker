import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans } from "../fonts";
import { colors, motion, radius, shadow } from "../theme";

export type StampTone = "brand" | "danger" | "success" | "neutral";

const TONES: Record<StampTone, { fill: string; tint: string; text: string }> = {
  brand: { fill: colors.brand, tint: colors.brandTint, text: colors.highlight },
  danger: { fill: colors.dangerFill, tint: colors.dangerTint, text: colors.danger },
  success: { fill: colors.successFill, tint: colors.successTint, text: colors.success },
  neutral: { fill: colors.primary, tint: colors.fillStrong, text: colors.textSecondary },
};

// Large badge that settles into place (replaces the old rubber stamp).
// `filled` = solid brand-button look; otherwise a tinted badge.
export const Stamp: React.FC<{
  children: React.ReactNode;
  tone?: StampTone;
  filled?: boolean;
  rotate?: string;
  fontSize?: number;
}> = ({ children, tone = "brand", filled = false, rotate = "0deg", fontSize = 56 }) => {
  const frame = useCurrentFrame();
  const t = TONES[tone];
  return (
    <Interactive.Div
      name="Stamp"
      style={{
        display: "inline-block",
        padding: `${fontSize * 0.34}px ${fontSize * 0.7}px`,
        borderRadius: radius.full,
        color: filled ? (tone === "neutral" ? colors.textInverse : colors.text) : t.text,
        backgroundColor: filled ? t.fill : t.tint,
        border: filled ? "none" : `1px solid ${colors.borderSoft}`,
        fontFamily: sans,
        fontSize,
        fontWeight: 600,
        letterSpacing: "-0.012em",
        lineHeight: 1.1,
        whiteSpace: "nowrap",
        boxShadow: filled ? shadow.elevated : "none",
        rotate,
        opacity: interpolate(frame, [0, 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 18], [1.12, 1], {
          easing: motion.easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          output: "perceptual-scale",
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
