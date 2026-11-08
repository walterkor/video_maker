import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { colors, sans } from "../../shared";
import { TemplateVideo } from "./TemplateVideo";

// 장면(scenes/S<n>*.tsx)을 잇는 메인 컴포넌트 예시. src/videos/<video-id>/<Pascal>.tsx로 복사해 쓴다.
// 장면 길이는 대본 타임스탬프의 초 × fps. 장면 사이 fade 15프레임이 이웃 장면과 겹치므로
// 메인 컴포지션 durationInFrames = Σ(초 × fps) − (장면 수 − 1) × 15. 여기서는 (10 + 10) × 30 − 15 = 585.
export const TemplateMain: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: sans }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={10 * fps} name="S1. 첫 장면">
          <TemplateVideo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
        <TransitionSeries.Sequence durationInFrames={10 * fps} name="S2. 다음 장면">
          <TemplateVideo />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
