import { Sequence } from "remotion";
import { useLayout } from "../theme";
import { Pill } from "./Pill";
import { Pop } from "./Pop";
import { Screenshot } from "./Screenshot";

// Side-by-side comparison of two screenshots with Before / After pills.
// `afterAt` = frame (relative to the parent Sequence) when the right side appears.
// The right slot is reserved from frame 0 so the layout does not jump.
// Defaults (2 x 800 wide, 500 tall images) fit inside <Stage>.
// In Shorts (portrait) the two sides stack vertically (900 wide, 360 tall each).
export const BeforeAfter: React.FC<{
  before: string;
  after: string;
  labels?: [string, string];
  width?: number; // width of each side
  maxHeight?: number;
  afterAt?: number;
  chrome?: boolean; // false = 브라우저 크롬 없이 보더·라운딩만
}> = ({ before, after, labels = ["Before", "After"], width, maxHeight, afterAt = 0, chrome = true }) => {
  const l = useLayout();
  const w = width ?? l.pairWidth;
  const mh = maxHeight ?? l.pairMaxHeight;
  const side = (label: string, src: string, tone: "neutral" | "brand") => (
    <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <Pill tone={tone} fontSize={28}>
        {label}
      </Pill>
      <Screenshot src={src} width={w} maxHeight={mh} chrome={chrome} />
    </div>
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: l.portrait ? "column" : "row",
        gap: 48,
        alignItems: l.portrait ? "center" : "flex-start",
      }}
    >
      <Pop name="Before">{side(labels[0], before, "neutral")}</Pop>
      {/* Reserved slot. Stacked: pill + gap + chrome + image ≈ mh + 120, so Before does not move. */}
      <div style={{ width: w, minHeight: l.portrait ? mh + 120 : undefined }}>
        <Sequence from={afterAt} layout="none" name="After">
          <Pop name="After">{side(labels[1], after, "brand")}</Pop>
        </Sequence>
      </div>
    </div>
  );
};
