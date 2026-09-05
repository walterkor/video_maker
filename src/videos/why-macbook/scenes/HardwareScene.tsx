import { Easing, Interactive, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Block, Caption, Card, ChapterChip, Em, Pill, Pop, Scene, Stage, Strike, Text, TitleCard, alpha, colors, mono } from "../../../shared";

const Chip: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 340, height: 340 }}>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 40,
          width: 260,
          height: 260,
          borderRadius: 36,
          boxShadow: `0 0 ${110 + Math.sin(frame / 12) * 25}px 30px ${alpha(colors.brand, 0.25)}`,
        }}
      />
      <svg width={340} height={340} viewBox="0 0 340 340" style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 9 }).map((_, i) => {
          const p = 70 + i * 25;
          return (
            <g key={i} stroke={colors.accent} strokeWidth={3} strokeLinecap="round" opacity={0.6}>
              <line x1={p} y1={10} x2={p} y2={40} />
              <line x1={p} y1={300} x2={p} y2={330} />
              <line x1={10} y1={p} x2={40} y2={p} />
              <line x1={300} y1={p} x2={330} y2={p} />
            </g>
          );
        })}
        <rect x={40} y={40} width={260} height={260} rx={36} fill={colors.surface} stroke={colors.accent} strokeWidth={2} />
        <rect x={62} y={62} width={216} height={216} rx={24} fill="none" stroke={alpha(colors.accent, 0.3)} strokeWidth={1.5} />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 6,
        }}
      >
        <Text mono style={{ fontSize: 120, fontWeight: 500, lineHeight: 1, letterSpacing: "-0.02em" }}>M1</Text>
        <Text variant="label" color={colors.textMuted}>APPLE SILICON</Text>
      </div>
    </div>
  );
};

const Battery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const level = interpolate(frame, [0, 4 * fps], [1, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <div
          style={{
            width: 124,
            height: 58,
            border: `3px solid ${colors.textMuted}`,
            borderRadius: 12,
            padding: 5,
            boxSizing: "border-box",
          }}
        >
          <div style={{ width: `${level * 100}%`, height: "100%", borderRadius: 5, backgroundColor: colors.success }} />
        </div>
        <div style={{ width: 8, height: 24, backgroundColor: colors.textMuted, borderRadius: 3 }} />
      </div>
      <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 500, color: colors.success }}>
        {Math.round(level * 100)}%
      </div>
    </div>
  );
};

// Ticks from 09:00 to 18:00 alongside the battery draining.
const Clock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hour = Math.floor(
    interpolate(frame, [0, 4 * fps], [9, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  return <span style={{ fontFamily: mono, color: colors.textSecondary }}>{String(hour).padStart(2, "0")}:00</span>;
};

const Sparkline: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={220} height={70} viewBox="0 0 220 70">
      <polyline
        points="4,50 60,52 110,55 160,60 216,64"
        fill="none"
        stroke={colors.textDim}
        strokeWidth={4}
        strokeDasharray={4}
        strokeLinecap="round"
        strokeDashoffset={interpolate(frame, [0, 30], [230, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />
      <polyline
        points="4,14 60,15 110,14 160,16 216,14"
        fill="none"
        stroke={colors.success}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={230}
        strokeDashoffset={interpolate(frame, [0, 30], [230, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />
    </svg>
  );
};

const StatCard: React.FC<{ visual: React.ReactNode; title: string; sub: React.ReactNode }> = ({
  visual,
  title,
  sub,
}) => {
  return (
    <Pop name="Stat card">
      <Card
        width={800}
        height={160}
        style={{ flexDirection: "row", justifyContent: "flex-start", gap: 32, padding: "24px 36px" }}
      >
        <div style={{ width: 250, display: "flex", justifyContent: "center", flexShrink: 0 }}>{visual}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, whiteSpace: "nowrap" }}>
          <Text variant="strong" style={{ fontSize: 42 }}>{title}</Text>
          <Text variant="small" color={colors.textMuted}>{sub}</Text>
        </div>
      </Card>
    </Pop>
  );
};

const ChipAndStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 100 }}>
      <Interactive.Div
        name="Chip column"
        style={{
          width: 480,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          translate: interpolate(frame, [7 * fps, 7 * fps + 30], ["450px 0px", "0px 0px"], {
            easing: Easing.spring({ damping: 200 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Sequence from={s(3)} layout="none" name="M1 chip">
          <Pop name="M1 chip">
            <Chip />
          </Pop>
        </Sequence>
        <div style={{ height: 70 }}>
          <Sequence from={s(20.5)} layout="none" name="No more outlets">
            <Pop name="No more outlets">
              <Text variant="body" color={colors.textSecondary}>
                <Strike delay={12}>콘센트 찾아 헤매기</Strike>
              </Text>
            </Pop>
          </Sequence>
        </div>
      </Interactive.Div>
      <div style={{ width: 800, display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ height: 160 }}>
          <Sequence from={s(7)} layout="none" name="Silent">
            <StatCard
              visual={
                <Text mono variant="subheading" color={colors.accent} style={{ fontWeight: 500 }}>0 dB</Text>
              }
              title="팬 소리 없이 조용"
              sub="무거운 프로젝트를 빌드해도 0 rpm"
            />
          </Sequence>
        </div>
        <div style={{ height: 160 }}>
          <Sequence from={s(12)} layout="none" name="Battery">
            <StatCard
              visual={<Battery />}
              title="하루 종일 가는 배터리"
              sub={
                <>
                  <Clock /> · 충전기 없이 카페에서
                </>
              }
            />
          </Sequence>
        </div>
        <div style={{ height: 160 }}>
          <Sequence from={s(16.5)} layout="none" name="Thermal">
            <StatCard visual={<Sparkline />} title="발열 적음, 성능 유지" sub="쓰로틀링으로 느려지지 않는다" />
          </Sequence>
        </div>
      </div>
    </div>
  );
};

const LaptopFront: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <div style={{ position: "relative", width: 1000, height: 540 }}>
      <svg width={1000} height={540} viewBox="0 0 1000 540" style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={colors.brand} />
            <stop offset="0.55" stopColor={colors.accent} />
            <stop offset="1" stopColor={colors.highlight} />
          </linearGradient>
        </defs>
        <rect x="180" y="20" width="640" height="400" rx="20" fill={colors.surface} stroke={colors.borderStrong} strokeWidth="2" />
        <rect
          x="198"
          y="38"
          width="604"
          height="364"
          rx="10"
          fill="url(#screenGrad)"
          opacity={interpolate(frame, [10, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        <path d="M110 432 H890 L930 486 H70 Z" fill={colors.surfaceActive} />
        <rect x="270" y="440" width="460" height="8" rx="3" fill={colors.surfaceHover} />
        <rect
          x="430"
          y="454"
          width="140"
          height="26"
          rx="6"
          fill={colors.surfaceHover}
          stroke={colors.highlight}
          strokeWidth={interpolate(frame, [s(2.5), s(2.5) + 12], [0, 4], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center" }}>
        <Sequence from={s(0.6)} layout="none" name="Display label">
          <Pop name="Display label">
            <Pill tone="primary" fontSize={44}>
              고해상도 디스플레이
            </Pill>
          </Pop>
        </Sequence>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 492, display: "flex", justifyContent: "center" }}>
        <Sequence from={s(2.5)} layout="none" name="Trackpad label">
          <Pop name="Trackpad label">
            <Pill fontSize={34}>트랙패드</Pill>
          </Pop>
        </Sequence>
      </div>
    </div>
  );
};

export const HardwareScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  return (
    <Scene>
      <Sequence from={s(3)} layout="none" name="Chapter chip">
        <ChapterChip index="03" title="애플 실리콘의 하드웨어" />
      </Sequence>
      <Stage>
        <Sequence from={s(2.6)} durationInFrames={s(26.9)} layout="none" name="Chip and stats">
          <Block>
            <ChipAndStats />
          </Block>
        </Sequence>
        <Sequence from={s(29.5)} layout="none" name="Display and trackpad">
          <LaptopFront />
        </Sequence>
      </Stage>
      <Sequence  durationInFrames={s(3)} name="Title card">
        <TitleCard index="03" title="애플 실리콘의 하드웨어" />
      </Sequence>

      <Caption from={3} to={6}>
        세 번째는 <Em>하드웨어</Em>입니다.
      </Caption>
      <Caption from={6} to={10}>
        <Em>M1 칩</Em>이 나온 이후로 판이 완전히 뒤집혔어요.
      </Caption>
      <Caption from={10} to={15}>
        무거운 프로젝트를 빌드해도 <Em>팬 소리 없이</Em> 조용하고,
      </Caption>
      <Caption from={15} to={19.5}>
        충전기 없이 카페에서 <Em>하루 종일</Em> 버티는 배터리.
      </Caption>
      <Caption from={19.5} to={23.5}>
        게다가 발열이 적으니 <Em>성능 저하</Em>도 없습니다.
      </Caption>
      <Caption from={23.5} to={29.5}>
        "코딩하다가 콘센트 찾아 헤매는" 경험이 사라진 것만으로도 체감이 어마어마하죠.
      </Caption>
      <Caption from={29.5} to={35}>
        여기에 어딜 가나 균일한 <Em>고해상도 디스플레이</Em>와 <Em>트랙패드</Em> 품질까지 더해지면,
      </Caption>
      <Caption from={35} to={40}>
        굳이 다른 걸 살 이유를 찾기가 어려워집니다.
      </Caption>
    </Scene>
  );
};
