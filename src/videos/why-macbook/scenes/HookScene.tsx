import { Easing, Interactive, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Block, Caption, Em, Pill, Pop, Scene, Stage, Text, colors, sans, typeScale } from "../../../shared";

// 7 of 10 laptops light up. -1 = stays dark.
const LIT_ORDER = [0, 1, -1, 2, 3, 4, -1, 5, 6, -1];

const Laptop: React.FC<{ litAt: number | null }> = ({ litAt }) => {
  const frame = useCurrentFrame();
  const glow =
    litAt === null
      ? 0
      : interpolate(frame, [litAt, litAt + 14], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return (
    <div
      style={{
        width: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: interpolate(frame, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 20], [0.8, 1], {
          easing: Easing.spring({ damping: 200 }),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          output: "perceptual-scale",
        }),
      }}
    >
      <div
        style={{
          width: 172,
          height: 110,
          borderRadius: 12,
          backgroundColor: colors.surfaceElevated,
          border: `1px solid ${colors.borderStrong}`,
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: `rgba(255,255,255,${0.08 + glow * 0.92})`,
            boxShadow: `0 0 ${glow * 30}px ${glow * 12}px rgba(255,255,255,${glow * 0.5})`,
          }}
        />
      </div>
      <div
        style={{
          width: 200,
          height: 10,
          borderRadius: 4,
          backgroundColor: colors.surfaceActive,
          marginTop: 3,
        }}
      />
    </div>
  );
};

const LaptopGrid: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
      <div style={{ height: 80, display: "flex", alignItems: "center" }}>
        <Sequence from={Math.round(4.5 * fps)} layout="none" name="7 of 10 label">
          <Pop name="7 of 10">
            <Pill accent fontSize={44}>
              10명 중 7명
            </Pill>
          </Pop>
        </Sequence>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 200px)", gap: "36px 44px" }}>
        {LIT_ORDER.map((order, i) => {
          const from = 6 + i * 4;
          const litAt = order < 0 ? null : 3 * fps + order * 8 - from;
          return (
            <Sequence key={i} from={from} layout="none" name="Laptop">
              <Laptop litAt={litAt} />
            </Sequence>
          );
        })}
      </div>
    </div>
  );
};

const WindowsChips: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
      <Pop name="Windows label">
        <Text variant="body" color={colors.textMuted}>윈도우 노트북은…</Text>
      </Pop>
      <div style={{ display: "flex" }}>
        {["더 싸다", "게임도 된다", "선택지도 많다"].map((t, i) => (
          <div key={t} style={{ width: 420, display: "flex", justifyContent: "center" }}>
            <Sequence from={10 + i * 10} layout="none" name="Windows chip">
              <Pop name="Windows chip">
                <Pill fontSize={52}>{t}</Pill>
              </Pop>
            </Sequence>
          </div>
        ))}
      </div>
    </div>
  );
};

const HookTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
      <Interactive.Div
        name="Hook title"
        style={{
          fontFamily: sans,
          ...typeScale.hero,
          textAlign: "center",
          color: colors.text,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 30], [0.85, 1], {
            easing: Easing.spring({ damping: 200 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        개발자들은 왜
        <br />
        <Em>맥북</Em>만 쓸까?
      </Interactive.Div>
      <div style={{ height: 90 }}>
        <Sequence from={3 * fps} layout="none" name="3 minutes">
          <Pop name="3 minutes">
            <Pill accent fontSize={44}>
              3분 정리
            </Pill>
          </Pop>
        </Sequence>
      </div>
    </div>
  );
};

export const HookScene: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Scene>
      <Stage>
        <Sequence  durationInFrames={Math.round(10.5 * fps)} layout="none" name="Cafe laptops">
          <Block>
            <LaptopGrid />
          </Block>
        </Sequence>
        <Sequence from={Math.round(10.5 * fps)} durationInFrames={4 * fps} layout="none" name="Windows chips">
          <Block>
            <WindowsChips />
          </Block>
        </Sequence>
        <Sequence from={Math.round(14.5 * fps)} layout="none" name="Hook title">
          <HookTitle />
        </Sequence>
      </Stage>

      <Caption from={0} to={2.5}>
        카페에 가보면 이상한 광경이 하나 있죠.
      </Caption>
      <Caption from={2.5} to={7.5}>
        노트북을 펴놓고 일하는 사람 <Em>열에 일곱</Em>은 사과 로고가 빛나고 있습니다.
      </Caption>
      <Caption from={7.5} to={10.5}>
        특히 개발자들 사이에서는 거의 <Em>교복 수준</Em>인데요.
      </Caption>
      <Caption from={10.5} to={14.5}>
        윈도우 노트북이 더 싸고, 게임도 되고, 선택지도 많은데…
      </Caption>
      <Caption from={14.5} to={17.5}>
        왜 개발자들은 굳이 <Em>맥북</Em>을 살까요?
      </Caption>
      <Caption from={17.5} to={20}>
        오늘 <Em>3분</Em> 안에 정리해 드립니다.
      </Caption>
    </Scene>
  );
};
