import { colors, radius, shadow } from "../theme";

// Panel: dark surface, hairline border, 1px inner top highlight.
// `muted` = translucent fill for de-emphasised items; `elevated` = floating.
export const Card: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
  muted?: boolean;
  elevated?: boolean;
  style?: React.CSSProperties;
}> = ({ children, width, height, muted = false, elevated = false, style }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius.lg,
        backgroundColor: muted ? "rgba(255,255,255,0.03)" : elevated ? colors.surfaceElevated : colors.surface,
        border: `1px solid ${muted ? colors.borderSoft : colors.border}`,
        boxShadow: elevated ? shadow.elevated : shadow.card,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 36,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
