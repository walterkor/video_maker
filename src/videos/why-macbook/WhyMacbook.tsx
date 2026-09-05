import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HardwareScene } from "./scenes/HardwareScene";
import { HookScene } from "./scenes/HookScene";
import { OutroScene } from "./scenes/OutroScene";
import { SetupScene } from "./scenes/SetupScene";
import { UnixScene } from "./scenes/UnixScene";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { colors, sans } from "../../shared";

// Scene lengths follow the script timestamps. Each 15-frame fade overlaps
// the neighbouring scenes, so the total is 5400 - 4 * 15 = 5340 frames.
export const WhyMacbook: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: sans }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={20 * fps} name="1. 오프닝 훅">
          <HookScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={50 * fps} name="2. 유닉스 기반 터미널">
          <UnixScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={40 * fps} name="3. 개발 환경 세팅">
          <SetupScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={40 * fps} name="4. 애플 실리콘">
          <HardwareScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={30 * fps} name="5. 반전 + 마무리">
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
