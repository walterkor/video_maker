import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Fades its content in and out at the edges of the enclosing Sequence.
export const Block: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: interpolate(
          frame,
          [0, 6, durationInFrames - 12, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      }}
    >
      {children}
    </div>
  );
};
