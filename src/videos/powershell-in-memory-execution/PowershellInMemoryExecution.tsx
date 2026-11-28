import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, staticFile, useVideoConfig } from "remotion";
import { ChapterChip, colors, sans } from "../../shared";
import { S1Hook } from "./scenes/S1Hook";
import { S2Disk } from "./scenes/S2Disk";
import { S4Topic } from "./scenes/S4Topic";
import { S5Define } from "./scenes/S5Define";
import { S6Memory } from "./scenes/S6Memory";
import { S7Skip } from "./scenes/S7Skip";
import { S8Lab } from "./scenes/S8Lab";
import { S9Script } from "./scenes/S9Script";
import { S10Server } from "./scenes/S10Server";
import { S11Run } from "./scenes/S11Run";
import { S12Log } from "./scenes/S12Log";
import { S13Command } from "./scenes/S13Command";
import { S16Proof } from "./scenes/S16Proof";
import { S18Close } from "./scenes/S18Close";
import { S19Outro } from "./scenes/S19Outro";
import {
  FADE_FRAMES,
  NARRATION,
  SCENE_FRAMES,
  SCENE_SPANS,
  SceneKey,
} from "./timing";

const F = SCENE_FRAMES;
// 전환은 <TransitionSeries>의 직계 자식이어야 한다(래퍼 컴포넌트로 빼면 런타임에서 거부된다).
const fadeTiming = linearTiming({ durationInFrames: FADE_FRAMES });

// 좌상단 칩은 영상 전체에 고정이다(챕터·TitleCard 없음). 장면마다 다시 나타나지 않게 메인에 한 번만 둔다.
const Chip: React.FC = () => (
  <ChapterChip index="PS" title="파워셸 인메모리 실행" />
);

export const PowershellInMemoryExecution: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: sans }}>
      <Audio src={staticFile(NARRATION)} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={F.S1} name="S1. 감염 장면">
          <S1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S2} name="S2. 디스크에 남는 파일 (설계도 S2·S3)">
          <S2Disk />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S4} name="S4. 오늘의 주제">
          <S4Topic />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S5} name="S5. 인메모리 실행이란">
          <S5Define />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S6} name="S6. 코드는 원래 메모리에서">
          <S6Memory />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S7} name="S7. 디스크 단계를 뺀다">
          <S7Skip />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S8} name="S8. 실습 환경">
          <S8Lab />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S9} name="S9. 테스트 스크립트">
          <S9Script />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S10} name="S10. 웹 서버 열기">
          <S10Server />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S11} name="S11. 한 줄로 실행">
          <S11Run />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S12} name="S12. 칼리 쪽 요청 기록">
          <S12Log />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S13} name="S13. 명령 두 부분 (설계도 S13~S15)">
          <S13Command />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S16} name="S16. 파일이 없다는 증거 (설계도 S16·S17)">
          <S16Proof />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S18} name="S18. 창을 닫으면">
          <S18Close />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fadeTiming}
        />
        <TransitionSeries.Sequence durationInFrames={F.S19} name="S19. 마무리">
          <S19Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Chip />
    </AbsoluteFill>
  );
};

// 장면별 컴포지션용. 그 장면만 보되 나레이션은 해당 구간부터 들리게 한다.
export const solo = (key: SceneKey, Component: React.FC): React.FC => {
  const Solo: React.FC = () => {
    const { fps } = useVideoConfig();
    return (
      <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: sans }}>
        <Audio
          src={staticFile(NARRATION)}
          trimBefore={Math.round(SCENE_SPANS[key][0] * fps)}
        />
        <Component />
        <Chip />
      </AbsoluteFill>
    );
  };
  return Solo;
};
