import { Sequence, useVideoConfig } from "remotion";
import { Caption, ChapterChip, Em, Pill, Pop, Scene, Stage, Text, TitleCard } from "../../shared";

// Starting point for a new video. Copy this folder to src/videos/<video-id>/,
// split the script into scenes/*.tsx, and join them with <TransitionSeries>
// (see src/videos/why-macbook/WhyMacbook.tsx). Details: CLAUDE.md.
export const TemplateVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <Scene>
      <Sequence from={s(3)} layout="none" name="Chapter chip">
        <ChapterChip index="01" title="챕터 제목" />
      </Sequence>

      <Stage>
        <Sequence from={s(2.6)} layout="none" name="Main visual">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
            <Pop name="Headline">
              <Text variant="title">여기에 핵심 문장</Text>
            </Pop>
            {/* Fixed-height slot so the layout does not jump when the pill appears. */}
            <div style={{ height: 90 }}>
              <Sequence from={s(1.5)} layout="none" name="Tag">
                <Pop name="Tag">
                  <Pill accent>강조 태그</Pill>
                </Pop>
              </Sequence>
            </div>
          </div>
        </Sequence>
      </Stage>

      <Sequence durationInFrames={s(3)} name="Title card">
        <TitleCard index="01" title="챕터 제목" />
      </Sequence>

      <Caption from={3} to={6}>
        자막은 초 단위로 쓰고, 핵심 단어는 <Em>강조</Em>합니다.
      </Caption>
      <Caption from={6} to={10}>
        다음 문장은 이전 문장이 끝나는 시점에서 시작합니다.
      </Caption>
    </Scene>
  );
};
