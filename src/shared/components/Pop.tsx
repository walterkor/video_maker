import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { motion } from "../theme";

// Generic entrance: fade + slight rise + settle from 96%. No overshoot.
// Place inside a <Sequence from> to stagger.
export const Pop: React.FC<{
  name: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ name, children, style }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={name}
      style={{
        ...style,
        opacity: interpolate(frame, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 22], [0.96, 1], {
          easing: motion.easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          output: "perceptual-scale",
        }),
        translate: interpolate(frame, [0, 22], ["0px 16px", "0px 0px"], {
          easing: motion.easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
