import { Img, staticFile } from "remotion";
import { sans } from "../fonts";
import { colors, radius, shadow, useLayout } from "../theme";

// OS chrome colours are depictions of the real UI, not palette tokens.
const MAC_LIGHTS = ["#ff5f57", "#febc2e", "#28c840"];

// Browser-style frame around a screenshot from public/<video-id>/.
// `src` is the path under public/, e.g. "<video-id>/01-home.png".
// `chrome={false}` drops the title bar (traffic lights) and keeps only the
// hairline border, radius and shadow. Use it when the image should be as big
// as possible and the "window" look adds nothing.
// The image keeps its aspect ratio and scales to `width`. `maxHeight` clips tall
// (full-page / mobile) captures at the bottom so the frame fits inside <Stage>
// (640px tall). Defaults fit one landscape capture in the stage; in Shorts
// (portrait) the defaults come from layoutShorts (900 wide, up to 900 tall).
export const Screenshot: React.FC<{
  src: string;
  width?: number;
  maxHeight?: number;
  title?: string;
  chrome?: boolean;
  style?: React.CSSProperties;
}> = ({ src, width, maxHeight, title, chrome = true, style }) => {
  const l = useLayout();
  return (
    <div
      style={{
        width: width ?? l.shotWidth,
        borderRadius: radius.xxl,
        backgroundColor: colors.surface,
        border: `1px solid ${colors.border}`,
        boxShadow: shadow.elevated,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {chrome ? (
        <div
          style={{
            height: 48,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            backgroundColor: colors.surfaceElevated,
            borderBottom: `1px solid ${colors.borderSoft}`,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {MAC_LIGHTS.map((c) => (
              <div
                key={c}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor: c,
                }}
              />
            ))}
          </div>
          {title ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily: sans,
                fontSize: 22,
                fontWeight: 500,
                color: colors.textMuted,
              }}
            >
              {title}
            </div>
          ) : null}
        </div>
      ) : null}
      <div style={{ maxHeight: maxHeight ?? l.shotMaxHeight, overflow: "hidden" }}>
        <Img
          src={staticFile(src)}
          style={{ width: "100%", display: "block" }}
        />
      </div>
    </div>
  );
};
