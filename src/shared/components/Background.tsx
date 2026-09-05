import { AbsoluteFill, useCurrentFrame } from "remotion";
import { alpha, colors } from "../theme";

// Near-black base with one soft brand glow drifting at the top and a faint
// accent glow bottom-right. No grid, no colour blobs: the surfaces do the work.
export const Background: React.FC<{ muted?: boolean }> = ({ muted = false }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Background"
      style={{ backgroundColor: muted ? colors.bgMuted : colors.bg, overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          width: 2400,
          height: 1500,
          borderRadius: "50%",
          left: -240,
          top: -1000,
          background: `radial-gradient(closest-side, ${alpha(colors.brand, 0.18)} 0%, ${alpha(colors.brand, 0)} 100%)`,
          translate: `${Math.sin(frame / 140) * 50}px ${Math.cos(frame / 170) * 30}px`,
          opacity: muted ? 0.35 : 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1600,
          height: 1200,
          borderRadius: "50%",
          right: -700,
          bottom: -800,
          background: `radial-gradient(closest-side, ${alpha(colors.accent, 0.07)} 0%, ${alpha(colors.accent, 0)} 100%)`,
          translate: `${Math.cos(frame / 160) * 40}px ${Math.sin(frame / 130) * 30}px`,
          opacity: muted ? 0.3 : 1,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
