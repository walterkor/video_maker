import { AbsoluteFill } from "remotion";
import { sans } from "../fonts";
import { Background } from "./Background";

// Root of every scene: animated background plus the default font.
export const Scene: React.FC<{ muted?: boolean; children: React.ReactNode }> = ({
  muted = false,
  children,
}) => {
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Background muted={muted} />
      {children}
    </AbsoluteFill>
  );
};
