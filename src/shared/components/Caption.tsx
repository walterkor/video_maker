import { Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { sans } from "../fonts";
import { colors, layout, motion } from "../theme";

// Emphasised words: light indigo, one step heavier.
export const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <span style={{ color: colors.highlight, fontWeight: 600 }}>{children}</span>;
};

const CaptionBody: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Caption text"
      style={{
        position: "absolute",
        left: layout.captionInset,
        right: layout.captionInset,
        bottom: layout.captionBottom,
        textAlign: "center",
        fontFamily: sans,
        fontSize: layout.captionFontSize,
        lineHeight: 1.5,
        fontWeight: 400,
        letterSpacing: "-0.011em",
        color: colors.textSecondary,
        wordBreak: "keep-all",
        textShadow: "0 2px 16px rgba(0,0,0,0.6)",
        opacity: interpolate(
          frame,
          [0, 8, durationInFrames - 6, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        translate: interpolate(frame, [0, 16], ["0px 14px", "0px 0px"], {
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

// Timing is given in seconds relative to the scene start.
export const Caption: React.FC<{
  from: number;
  to: number;
  children: React.ReactNode;
}> = ({ from, to, children }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      name="Caption"
      from={Math.round(from * fps)}
      durationInFrames={Math.round((to - from) * fps) - 6}
    >
      <CaptionBody>{children}</CaptionBody>
    </Sequence>
  );
};
