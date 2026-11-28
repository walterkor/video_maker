import { AbsoluteFill, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { mono, sans } from "../fonts";
import { alpha, colors, motion, radius, typeScale } from "../theme";

// Chapter opener: brand badge with the number, then the title in the hero
// weight, then a hairline that draws itself underneath.
export const TitleCard: React.FC<{ index: string; title: string }> = ({ index, title }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const rise = (from: number) =>
    interpolate(frame, [from, from + 24], ["0px 24px", "0px 0px"], {
      easing: motion.easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const show = (from: number) =>
    interpolate(frame, [from, from + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  return (
    <AbsoluteFill
      name="Title card"
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: alpha(colors.bg, 0.94),
        opacity: interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Interactive.Div
        name="Chapter badge"
        style={{
          fontFamily: mono,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1,
          padding: "16px 30px",
          borderRadius: radius.full,
          color: colors.highlight,
          backgroundColor: colors.brandTint,
          opacity: show(0),
          translate: rise(0),
        }}
      >
        {index}
      </Interactive.Div>
      <Interactive.Div
        name="Chapter title"
        style={{
          fontFamily: sans,
          ...typeScale.title,
          color: colors.text,
          textAlign: "center",
          padding: "0 80px",
          marginTop: 40,
          opacity: show(8),
          translate: rise(8),
        }}
      >
        {title}
      </Interactive.Div>
      <Interactive.Div
        name="Hairline"
        style={{
          height: 1,
          marginTop: 44,
          backgroundColor: colors.borderStrong,
          width: interpolate(frame, [14, 44], [0, 320], {
            easing: motion.easeOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
