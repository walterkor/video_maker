import "./index.css";
import { Composition, Folder, Still } from "remotion";
import { Background } from "./shared";
import { TemplateMain } from "./videos/_template/TemplateMain";
import { TemplateVideo } from "./videos/_template/TemplateVideo";

const FRAME = { fps: 30, width: 1920, height: 1080 } as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 영상은 src/videos/<video-id>/ 를 만들고 여기에 등록한다.
          메인 <Composition id="<Pascal>"> + <Folder name="<Pascal>-Scenes"> 안에 장면별 컴포지션. */}
      <Folder name="Templates">
        <Composition id="Template" component={TemplateVideo} durationInFrames={300} {...FRAME} />
        {/* 10s + 10s 장면, fade 15프레임 → 600 − 15 = 585 */}
        <Composition id="TemplateMain" component={TemplateMain} durationInFrames={585} {...FRAME} />
      </Folder>
      <Folder name="Assets">
        {/* 배경만 단독 이미지로 뽑을 때: npx remotion still Background out/background.png */}
        <Still id="Background" component={Background} width={1920} height={1080} />
      </Folder>
    </>
  );
};
