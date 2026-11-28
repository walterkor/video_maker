import "./index.css";
import {
  CalculateMetadataFunction,
  Composition,
  Folder,
  Still,
} from "remotion";
import { z } from "zod";
import { Background, layout, layoutShorts } from "./shared";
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
