import { AbsoluteFill, Easing, Interactive, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background, Block, Caption, Card, Cross, Em, Pill, Pop, Scene, Stage, Strike, Text, colors, mono } from "../../../shared";

const Cons: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  const items = [
    { label: "게임", at: 3 },
    { label: "가격", at: 5 },
    { label: "윈도우 전용 프로그램", at: 7.5 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
      <div style={{ height: 60, display: "flex", alignItems: "center" }}>
        <Sequence from={s(0.5)} layout="none" name="Cons label">
          <Pop name="Cons label">
            <Text variant="overline" color={colors.textDim}>
              맥북이 아쉬운 순간
            </Text>
          </Pop>
        </Sequence>
      </div>
      <div style={{ display: "flex", gap: 40 }}>
        {items.map((item) => (
          <div key={item.label} style={{ width: 500, height: 260 }}>
            <Sequence from={s(item.at)} layout="none" name="Con card">
              <Pop name="Con card">
                <Card width={500} height={260} muted style={{ gap: 20 }}>
                  <Cross size={80} />
                  <Text variant="strong" color={colors.textSecondary}>
                    {item.label}
                  </Text>
                </Card>
              </Pop>
            </Sequence>
          </div>
        ))}
      </div>
      <div style={{ height: 80 }}>
        <Sequence from={s(12)} layout="none" name="Still on Windows">
          <Pop name="Still on Windows">
            <Pill fontSize={34}>게임 개발 · 윈도우 서버 환경은 지금도 윈도우</Pill>
          </Pop>
        </Sequence>
      </div>
    </div>
  );
};

const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  const lines = ["서버와 같은 환경에서", "세팅 시간 아끼고", "배터리 걱정 없이"];
  return (
    <div
      style={{
        position: "relative",
        width: 1400,
        height: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Interactive.Div
        name="Three reasons"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          scale: interpolate(frame, [7.5 * fps, 7.5 * fps + 24], [1, 0.62], {
            easing: Easing.spring({ damping: 200 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
          translate: interpolate(frame, [7.5 * fps, 7.5 * fps + 24], ["0px 0px", "0px -190px"], {
            easing: Easing.spring({ damping: 200 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [7.5 * fps, 7.5 * fps + 24], [1, 0.5], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {lines.map((t, i) => (
          <div key={t} style={{ height: 104, display: "flex", alignItems: "center" }}>
            <Sequence from={s(1 + i * 2)} layout="none" name="Reason line">
              <Pop name="Reason line">
                <Text variant="heading">
                  <span style={{ color: colors.accent, fontFamily: mono, marginRight: 28 }}>{i + 1}</span>
                  {t}
                </Text>
              </Pop>
            </Sequence>
          </div>
        ))}
      </Interactive.Div>
      <Sequence from={s(7.5)} layout="none" name="Investment">
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Pop name="Not consumption">
            <Text variant="lead" color={colors.textMuted}>
              <Strike delay={10}>소비</Strike>가 아니라
            </Text>
          </Pop>
          <Sequence from={16} layout="none" name="Investment word">
            <Pop name="Investment word">
              <Text variant="display" color={colors.highlight}>
                투자
              </Text>
            </Pop>
          </Sequence>
        </div>
      </Sequence>
    </div>
  );
};

const EndCard: React.FC = () => {
  return (
    <Pop name="End card">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <Text variant="body" color={colors.textMuted}>개발자들은 왜 맥북만 쓸까?</Text>
        <Text variant="hero">
          다음 영상에서 만나요!
        </Text>
      </div>
    </Pop>
  );
};

const BrightBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(frame, [0, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Background />
    </AbsoluteFill>
  );
};

export const OutroScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <Scene muted>
      <Sequence from={s(16.5)} name="Brighten">
        <BrightBackground />
      </Sequence>
      <Stage>
        <Sequence  durationInFrames={s(16.5)} layout="none" name="Cons">
          <Block>
            <Cons />
          </Block>
        </Sequence>
        <Sequence from={s(16.5)} durationInFrames={s(11)} layout="none" name="Summary">
          <Block>
            <Summary />
          </Block>
        </Sequence>
        <Sequence from={s(27.5)} layout="none" name="End card">
          <EndCard />
        </Sequence>
      </Stage>

      <Caption from={0} to={3}>
        물론 맥북이 <Em>만능은 아닙니다</Em>.
      </Caption>
      <Caption from={3} to={7.5}>
        게임은 잘 안 돌아가고, 가격은 여전히 아프고,
      </Caption>
      <Caption from={7.5} to={12}>
        윈도우 전용 프로그램을 써야 하는 국내 환경에서는 답답할 때도 있죠.
      </Caption>
      <Caption from={12} to={16.5}>
        게임 개발이나 윈도우 서버 환경에서 일하는 분들은 지금도 <Em>윈도우</Em>를 씁니다.
      </Caption>
      <Caption from={16.5} to={19}>
        결국 정리하면 이겁니다.
      </Caption>
      <Caption from={19} to={24}>
        개발자가 맥북을 사는 건 <Em>감성이 아니라</Em> 일하기 위해서예요.
      </Caption>
      <Caption from={24} to={27.5}>
        도구에 쓰는 돈이 시간으로 돌아온다면, 그건 소비가 아니라 <Em>투자</Em>겠죠.
      </Caption>
      <Caption from={27.5} to={30}>
        여기까지, 개발자들이 맥북을 선호하는 이유였습니다.
      </Caption>
    </Scene>
  );
};
