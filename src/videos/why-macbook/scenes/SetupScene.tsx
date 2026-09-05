import { Sequence, useVideoConfig } from "remotion";
import { Arrow, Block, Caption, ChapterChip, Em, Lock, Pop, Scene, Stage, Stamp, TermLine, Terminal, Text, TitleCard, colors, mono, radius, sans, shadow } from "../../../shared";

const BrewTerminal: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  const lines: TermLine[] = [
    { kind: "dim", text: "# 새 노트북, 첫 번째 터미널", at: s(3.5) },
    { kind: "cmd", text: "brew install node python docker postgresql", at: s(8), typing: s(2) },
    { kind: "out", text: "==> Fetching 4 formulae...", at: s(12.5) },
    { kind: "ok", text: "✓ node 22.12", at: s(13.3) },
    { kind: "ok", text: "✓ python 3.13", at: s(14.1) },
    { kind: "ok", text: "✓ docker 27.4", at: s(14.9) },
    { kind: "ok", text: "✓ postgresql 17", at: s(15.7) },
    { kind: "out", text: "4 packages installed in 1m 12s", at: s(16.6) },
  ];
  return (
    <div style={{ position: "relative" }}>
      <Pop name="Brew terminal">
        <Terminal title="터미널 — Homebrew" width={1240} height={520} lines={lines} fontSize={32} />
      </Pop>
      <Sequence from={s(17)} layout="none" name="Half day sticker">
        <div style={{ position: "absolute", right: -40, top: -50 }}>
          <Stamp filled fontSize={44}>
            반나절이면 복원
          </Stamp>
        </div>
      </Sequence>
    </div>
  );
};

const FlowBox: React.FC<{ label: string; sub: string; lock?: boolean; code?: boolean }> = ({
  label,
  sub,
  lock = false,
  code = false,
}) => {
  return (
    <Pop name="Flow box">
      <div
        style={{
          width: 390,
          height: 210,
          borderRadius: radius.lg,
          boxSizing: "border-box",
          backgroundColor: lock ? colors.brandTint : colors.surface,
          border: `1px solid ${lock ? colors.brand : colors.border}`,
          boxShadow: shadow.card,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: code ? mono : sans,
            fontSize: 48,
            fontWeight: 600,
            letterSpacing: "-0.012em",
            color: colors.text,
            whiteSpace: "nowrap",
          }}
        >
          {lock ? <Lock size={52} /> : null}
          {label}
        </div>
        <Text variant="small" color={colors.textMuted}>{sub}</Text>
      </div>
    </Pop>
  );
};

const XcodeFlow: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 36 }}>
      <div style={{ width: 390, height: 210 }}>
        <FlowBox label="iOS 앱" sub="만들고 싶다" />
      </div>
      <div style={{ width: 110, height: 40 }}>
        <Sequence from={s(2.4)} layout="none" name="Arrow">
          <Arrow width={110} />
        </Sequence>
      </div>
      <div style={{ width: 390, height: 210 }}>
        <Sequence from={s(3)} layout="none" name="Xcode">
          <FlowBox label="Xcode" sub="이걸로만 빌드된다" code />
        </Sequence>
      </div>
      <div style={{ width: 110, height: 40 }}>
        <Sequence from={s(4.4)} layout="none" name="Arrow">
          <Arrow width={110} />
        </Sequence>
      </div>
      <div style={{ width: 390, height: 210 }}>
        <Sequence from={s(5)} layout="none" name="macOS only">
          <FlowBox label="macOS 전용" sub="다른 OS에서는 못 연다" lock />
        </Sequence>
      </div>
      <Sequence from={s(8.5)} layout="none" name="Must-have stamp">
        <div style={{ position: "absolute", left: "50%", top: "calc(100% + 48px)", translate: "-50% 0" }}>
          <Stamp tone="danger" filled fontSize={56}>
            필수 장비
          </Stamp>
        </div>
      </Sequence>
    </div>
  );
};

export const SetupScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <Scene>
      <Sequence from={s(3)} layout="none" name="Chapter chip">
        <ChapterChip index="02" title="개발 환경 세팅이 빠르다" />
      </Sequence>
      <Stage>
        <Sequence from={s(2.6)} durationInFrames={s(22.9)} layout="none" name="Homebrew terminal">
          <Block>
            <BrewTerminal />
          </Block>
        </Sequence>
        <Sequence from={s(25.5)} layout="none" name="Xcode flow">
          <XcodeFlow />
        </Sequence>
      </Stage>
      <Sequence  durationInFrames={s(3)} name="Title card">
        <TitleCard index="02" title="개발 환경 세팅이 빠르다" />
      </Sequence>

      <Caption from={3} to={6.5}>
        두 번째, 개발 환경 구축이 <Em>압도적으로</Em> 편합니다.
      </Caption>
      <Caption from={6.5} to={11}>
        맥에는 <Em>홈브루(Homebrew)</Em>라는 패키지 관리자가 있어서,
      </Caption>
      <Caption from={11} to={15.5}>
        터미널에 <Em>한 줄</Em>만 치면 필요한 도구가 알아서 설치됩니다.
      </Caption>
      <Caption from={15.5} to={20}>
        노드, 파이썬, 도커, 데이터베이스까지.
      </Caption>
      <Caption from={20} to={25.5}>
        새 노트북을 받아도 <Em>반나절</Em>이면 이전 환경을 그대로 복원할 수 있어요.
      </Caption>
      <Caption from={25.5} to={28.5}>
        그리고 하나 더. <Em>iOS 앱</Em>을 만들려면 선택지가 없습니다.
      </Caption>
      <Caption from={28.5} to={34}>
        애플이 <Em>Xcode</Em>를 맥에서만 열어주기 때문에,
      </Caption>
      <Caption from={34} to={40}>
        앱 개발자에게 맥북은 취향이 아니라 <Em>필수 장비</Em>예요.
      </Caption>
    </Scene>
  );
};
