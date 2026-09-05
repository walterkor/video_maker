import { sans } from "../fonts";
import { colors, radius, shadow } from "../theme";

export type PillTone = "neutral" | "brand" | "primary" | "success" | "danger";

const TONES: Record<PillTone, React.CSSProperties> = {
  neutral: {
    color: colors.textSecondary,
    backgroundColor: colors.fill,
    border: `1px solid ${colors.border}`,
  },
  brand: { color: colors.highlight, backgroundColor: colors.brandTint },
  primary: { color: colors.textInverse, backgroundColor: colors.primary, boxShadow: shadow.button },
  success: { color: colors.success, backgroundColor: colors.successTint },
  danger: { color: colors.danger, backgroundColor: colors.dangerTint },
};

// Badge / pill button. `accent` is shorthand for tone="brand".
export const Pill: React.FC<{
  children: React.ReactNode;
  tone?: PillTone;
  accent?: boolean;
  fontSize?: number;
}> = ({ children, tone, accent = false, fontSize = 40 }) => {
  const t = tone ?? (accent ? "brand" : "neutral");
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: `${fontSize * 0.36}px ${fontSize * 0.8}px`,
        borderRadius: radius.full,
        fontFamily: sans,
        fontSize,
        fontWeight: 500,
        lineHeight: 1.2,
        letterSpacing: "-0.011em",
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        ...TONES[t],
      }}
    >
      {children}
    </div>
  );
};
