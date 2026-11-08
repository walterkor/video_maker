import { AbsoluteFill } from "remotion";
import { colors, sans } from "../../shared";

// Root of every asset composition — the counterpart to <Scene> for videos.
//
// Assets are overlays: they render on a TRANSPARENT canvas so the result can
// be laid over other footage in an editor. That is why this deliberately does
// not mount <Background>. `backdrop="dark"` exists only so the *-Check
// compositions are viewable in Studio and in jpeg contact sheets; never render
// the deliverable with it.
export const AssetRoot: React.FC<{
  backdrop?: "none" | "dark";
  children: React.ReactNode;
}> = ({ backdrop = "none", children }) => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: sans,
        backgroundColor: backdrop === "dark" ? colors.bg : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
