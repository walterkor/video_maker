import { Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Block, Caption, Card, ChapterChip, Check, Em, Pill, Pop, Scene, Stage, TermLine, Terminal, Text, TitleCard, colors, mono, radius, sans, shadow } from "../../../shared";

const Node: React.FC<{ label: string; x: number; y: number; accent?: boolean }> = ({
  label,
  x,
  y,
  accent = false,
}) => {
  return (
    <div style={{ position: "absolute", left: x - 140, top: y - 50, width: 280, height: 100 }}>
      <Pop name="Tree node">
        <div
          style={{
            width: 280,
            height: 100,
            borderRadius: radius.lg,
            boxSizing: "border-box",
            backgroundColor: accent ? colors.brand : colors.surface,
            border: `1px solid ${accent ? colors.brand : colors.borderStrong}`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: mono,
            fontSize: 48,
            fontWeight: 500,
            color: colors.text,
            boxShadow: shadow.card,
          }}
        >
          {label}
        </div>
      </Pop>
    </div>
  );
};

const UnixTree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "relative", width: 900, height: 500 }}>
      <svg width={900} height={500} style={{ position: "absolute", left: 0, top: 0 }}>
        <path
          d="M450 150 V230 H190 V330"
          fill="none"
          stroke={colors.accent}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={500}
          strokeDashoffset={interpolate(frame, [4 * fps, 4 * fps + 24], [500, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        <path
          d="M450 150 V230 H710 V330"
          fill="none"
          stroke={colors.accent}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={500}
          strokeDashoffset={interpolate(frame, [4 * fps, 4 * fps + 24], [500, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </svg>
      <Sequence from={1 * fps} layout="none" name="UNIX">
        <Node label="UNIX" x={450} y={100} accent />
      </Sequence>
      <Sequence from={Math.round(4.4 * fps)} layout="none" name="macOS">
        <Node label="macOS" x={190} y={380} />
      </Sequence>
      <Sequence from={Math.round(4.7 * fps)} layout="none" name="Linux">
        <Node label="Linux" x={710} y={380} />
      </Sequence>
      <Sequence from={8 * fps} layout="none" name="Server badge">
        <div
          style={{
            position: "absolute",
            left: 710 - 200,
            top: 445,
            width: 400,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Pop name="Server badge">
            <Pill accent fontSize={30}>
              서버 대부분은 여기
            </Pill>
          </Pop>
        </div>
      </Sequence>
    </div>
  );
};

const TwinTerminals: React.FC = () => {
  const { fps } = useVideoConfig();
  const lines: TermLine[] = [
    { kind: "cmd", text: "cd ~/app && ./deploy.sh", at: 15, typing: 45 },
    { kind: "out", text: "Building project...", at: 72 },
    { kind: "ok", text: "✓ build finished in 2.1s", at: 95 },
    { kind: "ok", text: "✓ deployed", at: 115 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{ display: "flex", gap: 56 }}>
        <div style={{ width: 800, height: 400 }}>
          <Pop name="Mac terminal">
            <Terminal title="내 맥북 — zsh" width={800} height={400} lines={lines} />
          </Pop>
        </div>
        <div style={{ width: 800, height: 400 }}>
          <Sequence from={8} layout="none" name="Server terminal">
            <Pop name="Server terminal">
              <Terminal title="서버 (Linux) — bash" width={800} height={400} lines={lines} />
            </Pop>
          </Sequence>
        </div>
      </div>
      <div style={{ height: 90 }}>
        <Sequence from={Math.round(4.5 * fps)} layout="none" name="Same result">
          <Pop name="Same result">
            <Pill accent fontSize={40}>
              같은 명령어, 같은 결과
            </Pill>
          </Pop>
        </Sequence>
      </div>
    </div>
  );
};

const WindowsTerminal: React.FC = () => {
  const { fps } = useVideoConfig();
  const lines: TermLine[] = [
    { kind: "cmd", prompt: "C:\\Users\\dev> ", text: "cd ~/app", at: 12, typing: 30 },
    { kind: "err", text: "지정된 경로를 찾을 수 없습니다.", at: 50 },
    { kind: "cmd", prompt: "C:\\Users\\dev> ", text: "./deploy.sh", at: 80, typing: 36 },
    {
      kind: "err",
      text: "'.'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는 배치 파일이 아닙니다.",
      at: 125,
    },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{ height: 80, display: "flex", alignItems: "center" }}>
        <Sequence from={Math.round(3.5 * fps)} layout="none" name="Path compare">
          <Pop name="Path compare">
            <div
              style={{
                display: "flex",
                gap: 28,
                alignItems: "center",
                fontFamily: mono,
                fontSize: 40,
                fontWeight: 500,
              }}
            >
              <span style={{ color: colors.success }}>/home/dev/app</span>
              <span style={{ color: colors.textDim, fontFamily: sans, fontWeight: 400 }}>vs</span>
              <span style={{ color: colors.danger }}>C:\Users\dev\app</span>
            </div>
          </Pop>
        </Sequence>
      </div>
      <Pop name="Windows terminal">
        <Terminal
          title="명령 프롬프트 — cmd.exe"
          chrome="windows"
          width={1120}
          height={400}
          lines={lines}
        />
      </Pop>
    </div>
  );
};

const WslCompare: React.FC = () => {
  const { fps } = useVideoConfig();
  const steps = ["WSL 기능 켜기", "리눅스 배포판 설치", "재부팅", "경로·권한·환경 손보기"];
  return (
    <div style={{ display: "flex", gap: 48 }}>
      <Pop name="macOS card">
        <Card width={640} height={440}>
          <div style={{ fontFamily: mono, fontSize: 32, color: colors.accent, fontWeight: 500 }}>macOS</div>
          <Text variant="subheading" style={{ marginTop: 16 }}>
            설치하면 바로
          </Text>
          <div style={{ marginTop: 32 }}>
            <Sequence from={1 * fps} layout="none" name="Check">
              <Check size={110} />
            </Sequence>
          </div>
        </Card>
      </Pop>
      <Sequence from={8} layout="none" name="WSL card">
        <Pop name="WSL card">
          <Card width={640} height={440} style={{ alignItems: "flex-start", padding: "36px 52px" }}>
            <div style={{ fontFamily: mono, fontSize: 32, color: colors.textMuted, fontWeight: 500 }}>
              Windows + WSL
            </div>
            <Text variant="subheading" style={{ marginTop: 16 }}>
              설정하면 됨
            </Text>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10, height: 200 }}>
              {steps.map((s, i) => (
                <Sequence key={s} from={Math.round(4.5 * fps) + i * 10} layout="none" name="WSL step">
                  <Pop name="WSL step">
                    <div
                      style={{
                        fontFamily: sans,
                        fontSize: 32,
                        color: colors.textSecondary,
                        display: "flex",
                        gap: 16,
                        alignItems: "center",
                      }}
                    >
                      <span style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: colors.danger }} />
                      {s}
                    </div>
                  </Pop>
                </Sequence>
              ))}
            </div>
          </Card>
        </Pop>
      </Sequence>
    </div>
  );
};

const LazyDeveloper: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
      <Pop name="Lazy title">
        <Text variant="hero">
          개발자는 <span style={{ color: colors.highlight }}>게으르다</span>
        </Text>
      </Pop>
      <div style={{ height: 80 }}>
        <Sequence from={2 * fps} layout="none" name="Lazy sub">
          <Pop name="Lazy sub">
            <Text variant="body" color={colors.textMuted}>
              좋은 의미로. 같은 일을 두 번 하기 싫어한다는 뜻이죠.
            </Text>
          </Pop>
        </Sequence>
      </div>
    </div>
  );
};

export const UnixScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <Scene>
      <Sequence from={s(3)} layout="none" name="Chapter chip">
        <ChapterChip index="01" title="유닉스 기반 터미널" />
      </Sequence>
      <Stage>
        <Sequence from={s(2.6)} durationInFrames={s(13.4)} layout="none" name="Unix family tree">
          <Block>
            <UnixTree />
          </Block>
        </Sequence>
        <Sequence from={s(16)} durationInFrames={s(9.5)} layout="none" name="Mac vs server terminals">
          <Block>
            <TwinTerminals />
          </Block>
        </Sequence>
        <Sequence from={s(25.5)} durationInFrames={s(8.5)} layout="none" name="Windows terminal">
          <Block>
            <WindowsTerminal />
          </Block>
        </Sequence>
        <Sequence from={s(34)} durationInFrames={s(10)} layout="none" name="WSL compare">
          <Block>
            <WslCompare />
          </Block>
        </Sequence>
        <Sequence from={s(44)} layout="none" name="Lazy developer">
          <LazyDeveloper />
        </Sequence>
      </Stage>
      <Sequence  durationInFrames={s(3)} name="Title card">
        <TitleCard index="01" title="유닉스 기반 터미널" />
      </Sequence>

      <Caption from={3} to={7}>
        첫 번째 이유, 그리고 사실상 <Em>가장 큰 이유</Em>.
      </Caption>
      <Caption from={7} to={11}>
        맥은 <Em>유닉스 기반</Em> 운영체제라는 겁니다.
      </Caption>
      <Caption from={11} to={16}>
        우리가 만든 웹 서비스, 앱, API가 실제로 돌아가는 서버는 대부분 <Em>리눅스</Em>예요.
      </Caption>
      <Caption from={16} to={20.5}>
        그런데 맥의 터미널 환경은 리눅스와 <Em>거의 똑같이</Em> 동작합니다.
      </Caption>
      <Caption from={20.5} to={25.5}>
        내 노트북에서 짠 코드와 명령어가 서버에서도 <Em>그대로</Em> 돌아간다는 거죠.
      </Caption>
      <Caption from={25.5} to={29}>
        윈도우에서는 이게 <Em>미묘하게 어긋납니다</Em>.
      </Caption>
      <Caption from={29} to={34}>
        경로 구분자부터 다르고, 셸 스크립트 하나 돌리려 해도 환경부터 손봐야 해요.
      </Caption>
      <Caption from={34} to={38.5}>
        물론 요즘은 <Em>WSL</Em>이라는 훌륭한 대안이 있지만,
      </Caption>
      <Caption from={38.5} to={44}>
        "설치하면 바로 되는 것"과 "설정하면 되는 것"의 차이는 생각보다 큽니다.
      </Caption>
      <Caption from={44} to={50}>
        개발자는 <Em>게으르거든요</Em>. 좋은 의미로요.
      </Caption>
    </Scene>
  );
};
