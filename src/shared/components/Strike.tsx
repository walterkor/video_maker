import { interpolate, useCurrentFrame } from "remotion";
import { colors, motion } from "../theme";

// Text with a line that grows across it (danger red by default).
export const Strike: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
}> = ({ children, delay = 0, color = colors.danger }) => {
  const frame = useCurrentFrame();
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span
        style={{
          position: "absolute",
          left: 0,
          top: "52%",
          height: "0.07em",
          borderRadius: 4,
          backgroundColor: color,
          width: `${interpolate(frame, [delay, delay + 16], [0, 100], {
            easing: motion.easeOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}%`,
        }}
      />
    </span>
  );
};
