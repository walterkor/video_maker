import { useLayout } from "../theme";

// The area above the caption band where scene visuals live.
// Insets follow the platform (16:9 or Shorts 9:16), see useLayout().
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const l = useLayout();
  return (
    <div
      style={{
        position: "absolute",
        top: l.stageTop,
        bottom: l.stageBottom,
        left: l.safeX,
        right: l.safeX,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
};
