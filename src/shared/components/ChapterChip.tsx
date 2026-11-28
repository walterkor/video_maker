import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { mono, sans } from "../fonts";
import { colors, motion, radius, useLayout } from "../theme";

// Top-left breadcrumb: pill with a brand-tinted number badge.
export const ChapterChip: React.FC<{ index: string; title: string }> = ({ index, title }) => {
  const frame = useCurrentFrame();
  const l = useLayout();
  return (
    <Interactive.Div
      name="Chapter chip"
      style={{
        position: "absolute",
        left: l.chipLeft,
        top: l.chipTop,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "10px 24px 10px 12px",
        borderRadius: radius.full,
        backgroundColor: colors.fill,
        border: `1px solid ${colors.border}`,
        fontFamily: sans,
        fontSize: 26,
        fontWeight: 500,
        letterSpacing: "-0.011em",
        color: colors.textSecondary,
        opacity: interpolate(frame, [0, 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 20], ["-16px 0px", "0px 0px"], {
          easing: motion.easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <span
        style={{
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 24,
          color: colors.highlight,
          backgroundColor: colors.brandTint,
          borderRadius: radius.full,
          padding: "6px 14px",
        }}
      >
        {index}
      </span>
      <span>{title}</span>
    </Interactive.Div>
  );
};
