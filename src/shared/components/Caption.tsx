import { Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { sans } from "../fonts";
import { colors, motion, useLayout } from "../theme";

// Emphasised words: light indigo, one step heavier.
export const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <span style={{ color: colors.highlight, fontWeight: 600 }}>{children}</span>;
};

const CaptionBody: React.FC<{ fontSize?: number; children: React.ReactNode }> = ({ fontSize, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const l = useLayout();
  return (
    <Interactive.Div
      name="Caption text"
      style={{
        position: "absolute",
        left: l.captionInset,
        right: l.captionInset,
        bottom: l.captionBottom,
        textAlign: "center",
        fontFamily: sans,
        fontSize: fontSize ?? l.captionFontSize,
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
// `fontSize` overrides the platform default for one video (e.g. 42 instead of the Shorts 48).
export const Caption: React.FC<{
  from: number;
  to: number;
  fontSize?: number;
  children: React.ReactNode;
}> = ({ from, to, fontSize, children }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      name="Caption"
      from={Math.round(from * fps)}
      durationInFrames={Math.round((to - from) * fps) - 6}
    >
      <CaptionBody fontSize={fontSize}>{children}</CaptionBody>
    </Sequence>
  );
};
