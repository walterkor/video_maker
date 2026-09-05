import { mono, sans } from "../fonts";
import { colors, typeScale, TextVariant } from "../theme";

// Typography primitive. Prefer a variant from the type scale; use `style`
// only for one-off tweaks (margins, a size that must fit a box).
// Emphasis is done Linear-style: the key words stay `text` white (or
// `highlight`), the rest is set in textSecondary / textMuted.
export const Text: React.FC<{
  variant?: TextVariant;
  mono?: boolean;
  color?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ variant, mono: useMono = false, color = colors.text, style, children }) => {
  const preset = variant ? typeScale[variant] : {};
  return (
    <div
      style={{
        fontFamily: useMono ? mono : sans,
        color,
        wordBreak: "keep-all",
        ...preset,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
