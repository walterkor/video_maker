import "./index.css";
import {
  CalculateMetadataFunction,
  Composition,
  Folder,
  Still,
} from "remotion";
import { z } from "zod";
import { Background, layout, layoutShorts } from "./shared";
import {
  PowershellInMemoryExecution,
  solo,
} from "./videos/powershell-in-memory-execution/PowershellInMemoryExecution";
import { S1Hook } from "./videos/powershell-in-memory-execution/scenes/S1Hook";
import { S2Disk } from "./videos/powershell-in-memory-execution/scenes/S2Disk";
import { S4Topic } from "./videos/powershell-in-memory-execution/scenes/S4Topic";
import { S5Define } from "./videos/powershell-in-memory-execution/scenes/S5Define";
import { S6Memory } from "./videos/powershell-in-memory-execution/scenes/S6Memory";
import { S7Skip } from "./videos/powershell-in-memory-execution/scenes/S7Skip";
import { S8Lab } from "./videos/powershell-in-memory-execution/scenes/S8Lab";
import { S9Script } from "./videos/powershell-in-memory-execution/scenes/S9Script";
import { S10Server } from "./videos/powershell-in-memory-execution/scenes/S10Server";
import { S11Run } from "./videos/powershell-in-memory-execution/scenes/S11Run";
import { S12Log } from "./videos/powershell-in-memory-execution/scenes/S12Log";
import { S13Command } from "./videos/powershell-in-memory-execution/scenes/S13Command";
import { S16Proof } from "./videos/powershell-in-memory-execution/scenes/S16Proof";
import { S18Close } from "./videos/powershell-in-memory-execution/scenes/S18Close";
import { S19Outro } from "./videos/powershell-in-memory-execution/scenes/S19Outro";
import {
  SCENE_FRAMES,
  TOTAL_FRAMES,
} from "./videos/powershell-in-memory-execution/timing";
import { TemplateMain } from "./videos/_template/TemplateMain";
import { TemplateVideo } from "./videos/_template/TemplateVideo";

// 플랫폼 선택: Studio 오른쪽 Props 패널의 `platform` 드롭다운. shorts를 고르면 캔버스가 1080x1920으로 바뀐다.
// CLI는 `--props='{"platform":"shorts"}'`. 장면 코드는 useLayout()으로 두 캔버스를 모두 따라간다.
const platformSchema = z.object({ platform: z.enum(["youtube", "shorts"]) });
const byPlatform: CalculateMetadataFunction<z.infer<typeof platformSchema>> = ({
  props,
  compositionId,
}) => {
  const shorts = props.platform === "shorts";
  const l = shorts ? layoutShorts : layout;
  return {
    width: l.width,
    height: l.height,
    defaultOutName: shorts ? `${compositionId}-shorts` : compositionId,
  };
};
const FRAME = {
  fps: 30,
  width: 1920,
  height: 1080,
  schema: platformSchema,
  calculateMetadata: byPlatform,
} as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 영상은 src/videos/<video-id>/ 를 만들고 여기에 등록한다.
          메인 <Composition id="<Pascal>"> + <Folder name="<Pascal>-Scenes"> 안에 장면별 컴포지션.
          defaultProps는 Studio가 되써야 하므로 인라인 리터럴로 둔다. */}
      {/* 설계도 study/doc/shorts/powershell-in-memory-execution.html 기준 쇼츠. 길이는 나레이션(timing.ts)을 따른다. */}
      <Composition
        id="PowershellInMemoryExecution"
        component={PowershellInMemoryExecution}
        durationInFrames={TOTAL_FRAMES}
        defaultProps={{ platform: "shorts" }}
        {...FRAME}
      />
      <Folder name="PowershellInMemoryExecution-Scenes">
        <Composition
          id="PS-S1-Hook"
          component={solo("S1", S1Hook)}
          durationInFrames={SCENE_FRAMES.S1}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S2-Disk"
          component={solo("S2", S2Disk)}
          durationInFrames={SCENE_FRAMES.S2}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S4-Topic"
          component={solo("S4", S4Topic)}
          durationInFrames={SCENE_FRAMES.S4}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S5-Define"
          component={solo("S5", S5Define)}
          durationInFrames={SCENE_FRAMES.S5}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S6-Memory"
          component={solo("S6", S6Memory)}
          durationInFrames={SCENE_FRAMES.S6}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S7-Skip"
          component={solo("S7", S7Skip)}
          durationInFrames={SCENE_FRAMES.S7}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S8-Lab"
          component={solo("S8", S8Lab)}
          durationInFrames={SCENE_FRAMES.S8}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S9-Script"
          component={solo("S9", S9Script)}
          durationInFrames={SCENE_FRAMES.S9}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S10-Server"
          component={solo("S10", S10Server)}
          durationInFrames={SCENE_FRAMES.S10}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S11-Run"
          component={solo("S11", S11Run)}
          durationInFrames={SCENE_FRAMES.S11}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S12-Log"
          component={solo("S12", S12Log)}
          durationInFrames={SCENE_FRAMES.S12}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S13-Command"
          component={solo("S13", S13Command)}
          durationInFrames={SCENE_FRAMES.S13}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S16-Proof"
          component={solo("S16", S16Proof)}
          durationInFrames={SCENE_FRAMES.S16}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S18-Close"
          component={solo("S18", S18Close)}
          durationInFrames={SCENE_FRAMES.S18}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
        <Composition
          id="PS-S19-Outro"
          component={solo("S19", S19Outro)}
          durationInFrames={SCENE_FRAMES.S19}
          defaultProps={{ platform: "shorts" }}
          {...FRAME}
        />
      </Folder>
      <Folder name="Templates">
        <Composition
          id="Template"
          component={TemplateVideo}
          durationInFrames={300}
          defaultProps={{ platform: "youtube" }}
          {...FRAME}
        />
        {/* 10s + 10s 장면, fade 15프레임 → 600 − 15 = 585 */}
        <Composition
          id="TemplateMain"
          component={TemplateMain}
          durationInFrames={585}
          defaultProps={{ platform: "youtube" }}
          {...FRAME}
        />
      </Folder>
      <Folder name="Assets">
        {/* 배경만 단독 이미지로 뽑을 때: npx remotion still Background out/background.png */}
        <Still
          id="Background"
          component={Background}
          width={1920}
          height={1080}
        />
        <Still
          id="BackgroundShorts"
          component={Background}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
