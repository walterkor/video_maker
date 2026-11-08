import { Sequence } from "remotion";
import { Pill } from "./Pill";
import { Pop } from "./Pop";
import { Screenshot } from "./Screenshot";

// Side-by-side comparison of two screenshots with Before / After pills.
// `afterAt` = frame (relative to the parent Sequence) when the right side appears.
// The right slot is reserved from frame 0 so the layout does not jump.
// Defaults (2 x 800 wide, 500 tall images) fit inside <Stage>.
export const BeforeAfter: React.FC<{
  before: string;
  after: string;
  labels?: [string, string];
  width?: number; // width of each side
  maxHeight?: number;
  afterAt?: number;
  chrome?: boolean; // false = 브라우저 크롬 없이 보더·라운딩만
}> = ({ before, after, labels = ["Before", "After"], width = 800, maxHeight = 500, afterAt = 0, chrome = true }) => {
  const side = (label: string, src: string, tone: "neutral" | "brand") => (
    <div style={{ width, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <Pill tone={tone} fontSize={28}>
        {label}
      </Pill>
      <Screenshot src={src} width={width} maxHeight={maxHeight} chrome={chrome} />
    </div>
  );
  return (
    <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
      <Pop name="Before">{side(labels[0], before, "neutral")}</Pop>
      <div style={{ width }}>
        <Sequence from={afterAt} layout="none" name="After">
          <Pop name="After">{side(labels[1], after, "brand")}</Pop>
        </Sequence>
      </div>
    </div>
  );
};
