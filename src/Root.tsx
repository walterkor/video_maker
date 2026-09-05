import "./index.css";
import { Composition, Folder, Still } from "remotion";
import { Background } from "./shared";
import { TemplateVideo } from "./videos/_template/TemplateVideo";
import { HardwareScene } from "./videos/why-macbook/scenes/HardwareScene";
import { HookScene } from "./videos/why-macbook/scenes/HookScene";
import { OutroScene } from "./videos/why-macbook/scenes/OutroScene";
import { SetupScene } from "./videos/why-macbook/scenes/SetupScene";
import { UnixScene } from "./videos/why-macbook/scenes/UnixScene";
import { WhyMacbook } from "./videos/why-macbook/WhyMacbook";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhyMacbook"
        component={WhyMacbook}
        durationInFrames={5340}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="WhyMacbook-Scenes">
        <Composition id="Scene1-Hook" component={HookScene} durationInFrames={600} fps={30} width={1920} height={1080} />
        <Composition id="Scene2-Unix" component={UnixScene} durationInFrames={1500} fps={30} width={1920} height={1080} />
        <Composition id="Scene3-Setup" component={SetupScene} durationInFrames={1200} fps={30} width={1920} height={1080} />
        <Composition id="Scene4-Hardware" component={HardwareScene} durationInFrames={1200} fps={30} width={1920} height={1080} />
        <Composition id="Scene5-Outro" component={OutroScene} durationInFrames={900} fps={30} width={1920} height={1080} />
      </Folder>
      <Folder name="Templates">
        <Composition id="Template" component={TemplateVideo} durationInFrames={300} fps={30} width={1920} height={1080} />
      </Folder>
      <Folder name="Assets">
        {/* 배경만 단독 이미지로 뽑을 때: npx remotion still Background out/background.png */}
        <Still id="Background" component={Background} width={1920} height={1080} />
      </Folder>
    </>
  );
};
